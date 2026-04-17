const FINNHUB_BASE_URL = "https://finnhub.io/api/v1";
const FREE_TIER_MAX_CALLS_PER_MINUTE = 60;
const MIN_REQUEST_INTERVAL_MS = Math.ceil(60_000 / FREE_TIER_MAX_CALLS_PER_MINUTE);
const MARKET_CAP_TTL_MS = 24 * 60 * 60 * 1000;

const CRYPTO_SYMBOL_MAP: Record<string, string> = {
  BTC: "BINANCE:BTCUSDT",
  ETH: "BINANCE:ETHUSDT",
};

const PERIOD_TO_POINTS: Record<string, number> = {
  "1m": 60,
  "5m": 80,
  "1h": 100,
  "1d": 120,
  "1w": 150,
};

const INTERVAL_TO_RESOLUTION: Record<string, string> = {
  "1m": "1",
  "5m": "5",
  "15m": "15",
  "30m": "30",
  "1h": "60",
  "4h": "240",
  "1d": "D",
  "1w": "W",
};

const INTERVAL_TO_SECONDS: Record<string, number> = {
  "1m": 60,
  "5m": 5 * 60,
  "15m": 15 * 60,
  "30m": 30 * 60,
  "1h": 60 * 60,
  "4h": 4 * 60 * 60,
  "1d": 24 * 60 * 60,
  "1w": 7 * 24 * 60 * 60,
};

let requestQueue: Promise<void> = Promise.resolve();
let nextAllowedRequestAt = 0;

const marketCapCache = new Map<string, { value: number; expiresAt: number }>();

type ResolvedSymbol = {
  symbol: string;
  kind: "stock" | "crypto";
};

type FinnhubQuoteResponse = {
  c: number;
  d: number;
  dp: number;
  h: number;
  l: number;
  o: number;
  pc: number;
  t: number;
};

type FinnhubCandleResponse = {
  c: number[];
  h: number[];
  l: number[];
  o: number[];
  s: "ok" | "no_data";
  t: number[];
  v: number[];
};

type FinnhubProfileResponse = {
  marketCapitalization?: number | null;
};

export type FinnhubQuote = {
  price: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  marketCap: number;
  timestamp: number;
};

export type FinnhubCandle = {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export class FinnhubError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "FinnhubError";
    this.status = status;
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function getFinnhubApiKey() {
  return process.env.FINNHUB_API_KEY?.trim() ?? "";
}

function resolveFinnhubSymbol(rawSymbol: string): ResolvedSymbol {
  const normalized = rawSymbol.toUpperCase();

  if (normalized.includes(":")) {
    return { symbol: normalized, kind: "crypto" };
  }

  const mappedCrypto = CRYPTO_SYMBOL_MAP[normalized];
  if (mappedCrypto) {
    return { symbol: mappedCrypto, kind: "crypto" };
  }

  return { symbol: normalized, kind: "stock" };
}

async function enqueueFinnhubRequest<T>(task: () => Promise<T>) {
  const runTask = async () => {
    const waitMs = Math.max(0, nextAllowedRequestAt - Date.now());
    if (waitMs > 0) {
      await sleep(waitMs);
    }

    try {
      return await task();
    } finally {
      nextAllowedRequestAt = Date.now() + MIN_REQUEST_INTERVAL_MS;
    }
  };

  const resultPromise = requestQueue.then(runTask, runTask);
  requestQueue = resultPromise.then(
    () => undefined,
    () => undefined,
  );

  return resultPromise;
}

async function finnhubFetch<T>(
  endpoint: string,
  params: Record<string, string | number | undefined>,
): Promise<T> {
  const apiKey = getFinnhubApiKey();
  if (!apiKey) {
    throw new FinnhubError("FINNHUB_API_KEY is not configured", 500);
  }

  const url = new URL(endpoint, FINNHUB_BASE_URL);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });
  url.searchParams.set("token", apiKey);

  return enqueueFinnhubRequest(async () => {
    const response = await fetch(url.toString(), { cache: "no-store" });

    if (!response.ok) {
      const message = await response.text();
      throw new FinnhubError(
        message || `Finnhub request failed with status ${response.status}`,
        response.status,
      );
    }

    return (await response.json()) as T;
  });
}

function getHistoricalWindow(period: string, interval: string) {
  const points = PERIOD_TO_POINTS[period] ?? 100;
  const secondsPerCandle = INTERVAL_TO_SECONDS[interval] ?? 60 * 60;
  const resolution = INTERVAL_TO_RESOLUTION[interval] ?? "60";
  const to = Math.floor(Date.now() / 1000);
  const from = to - points * secondsPerCandle;

  return { from, to, resolution };
}

async function getMarketCap(symbol: string) {
  const cached = marketCapCache.get(symbol);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const profile = await finnhubFetch<FinnhubProfileResponse>("/stock/profile2", { symbol });
  const marketCapMillions = Number(profile.marketCapitalization ?? 0);
  const marketCap = Number.isFinite(marketCapMillions)
    ? Math.round(marketCapMillions * 1_000_000)
    : 0;

  marketCapCache.set(symbol, {
    value: marketCap,
    expiresAt: Date.now() + MARKET_CAP_TTL_MS,
  });

  return marketCap;
}

export function hasFinnhubApiKey() {
  return Boolean(getFinnhubApiKey());
}

export async function fetchFinnhubQuote(rawSymbol: string): Promise<FinnhubQuote | null> {
  const { symbol, kind } = resolveFinnhubSymbol(rawSymbol);
  const quote = await finnhubFetch<FinnhubQuoteResponse>("/quote", { symbol });

  const missingQuote = quote.t === 0 || quote.c === 0;
  if (missingQuote) {
    return null;
  }

  let marketCap = 0;
  if (kind === "stock") {
    marketCap = await getMarketCap(symbol);
  }

  return {
    price: quote.c,
    change: quote.d,
    changePercent: quote.dp,
    open: quote.o,
    high: quote.h,
    low: quote.l,
    marketCap,
    timestamp: quote.t,
  };
}

export async function fetchFinnhubHistorical(
  rawSymbol: string,
  period: string,
  interval: string,
): Promise<FinnhubCandle[]> {
  const { symbol, kind } = resolveFinnhubSymbol(rawSymbol);
  const { from, to, resolution } = getHistoricalWindow(period, interval);

  const endpoint = kind === "crypto" ? "/crypto/candle" : "/stock/candle";
  const response = await finnhubFetch<FinnhubCandleResponse>(endpoint, {
    symbol,
    resolution,
    from,
    to,
  });

  if (response.s !== "ok") {
    return [];
  }

  const count = Math.min(
    response.t.length,
    response.o.length,
    response.h.length,
    response.l.length,
    response.c.length,
    response.v.length,
  );
  const candles: FinnhubCandle[] = [];

  for (let index = 0; index < count; index += 1) {
    candles.push({
      timestamp: response.t[index],
      open: response.o[index],
      high: response.h[index],
      low: response.l[index],
      close: response.c[index],
      volume: response.v[index],
    });
  }

  return candles;
}
