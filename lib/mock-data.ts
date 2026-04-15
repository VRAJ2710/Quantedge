import type {
  Alert,
  Asset,
  Candle,
  CommitteeMessage,
  MarketQuote,
  NewsArticle,
  Trade,
  Watchlist,
} from "@/lib/types";

const BASE_ASSETS: Asset[] = [
  { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", type: "stock" },
  { symbol: "MSFT", name: "Microsoft Corp.", exchange: "NASDAQ", type: "stock" },
  { symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ", type: "stock" },
  { symbol: "AMZN", name: "Amazon.com Inc.", exchange: "NASDAQ", type: "stock" },
  { symbol: "TSLA", name: "Tesla Inc.", exchange: "NASDAQ", type: "stock" },
  { symbol: "BTC", name: "Bitcoin", exchange: "CRYPTO", type: "crypto" },
  { symbol: "ETH", name: "Ethereum", exchange: "CRYPTO", type: "crypto" },
  { symbol: "SPY", name: "SPDR S&P 500 ETF", exchange: "NYSEARCA", type: "etf" },
  { symbol: "QQQ", name: "Invesco QQQ Trust", exchange: "NASDAQ", type: "etf" },
  { symbol: "GLD", name: "SPDR Gold Shares", exchange: "NYSEARCA", type: "commodity" },
];

const BASE_PRICES: Record<string, number> = {
  AAPL: 186.22,
  MSFT: 427.65,
  GOOGL: 173.88,
  AMZN: 202.14,
  TSLA: 229.1,
  BTC: 67320.13,
  ETH: 3441.44,
  SPY: 548.32,
  QQQ: 474.67,
  GLD: 221.54,
};

function seeded(symbol: string): number {
  return Array.from(symbol).reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function randomWalk(index: number, symbol: string): number {
  const base = seeded(symbol) % 23;
  const wave = Math.sin((index + base) / 7) * 0.015;
  const noise = ((index * 11 + base * 17) % 19) / 1000;
  return wave + noise - 0.008;
}

export function getMockAssets(): Asset[] {
  return BASE_ASSETS.map((asset) => {
    const quote = getMockQuote(asset.symbol);
    return {
      ...asset,
      price: quote?.price ?? 0,
      change: quote?.change ?? 0,
      changePercent: quote?.changePercent ?? 0,
      volume: quote?.volume ?? 0,
      marketCap: quote?.marketCap ?? 0,
    } as Asset & {
      price: number;
      change: number;
      changePercent: number;
      volume: number;
      marketCap: number;
    };
  });
}

export function getMockQuotes(): MarketQuote[] {
  return BASE_ASSETS.map((asset, index) => {
    const price = BASE_PRICES[asset.symbol];
    const drift = randomWalk(index + 40, asset.symbol);
    const change = price * drift;
    return {
      symbol: asset.symbol,
      price: Number((price + change).toFixed(asset.type === "crypto" ? 2 : 2)),
      change: Number(change.toFixed(2)),
      changePercent: Number((drift * 100).toFixed(2)),
      open: Number((price - change * 0.5).toFixed(2)),
      high: Number((price + Math.abs(change) * 1.4).toFixed(2)),
      low: Number((price - Math.abs(change) * 1.4).toFixed(2)),
      volume: 1_000_000 + index * 240_000,
      marketCap: 200_000_000_000 + index * 30_000_000_000,
      timestamp: new Date().toISOString(),
    };
  });
}

export function getMockQuote(symbol: string): MarketQuote | undefined {
  return getMockQuotes().find((quote) => quote.symbol === symbol.toUpperCase());
}

export function getMockCandles(symbol: string, points = 100): Candle[] {
  const key = symbol.toUpperCase();
  const base = BASE_PRICES[key] ?? 120;
  const output: Candle[] = [];
  let current = base;

  for (let index = points; index > 0; index -= 1) {
    const now = Date.now() - index * 60 * 60 * 1000;
    const movement = randomWalk(index, key);
    const open = current;
    const close = Number((open * (1 + movement)).toFixed(2));
    const high = Number((Math.max(open, close) * (1 + 0.006)).toFixed(2));
    const low = Number((Math.min(open, close) * (1 - 0.006)).toFixed(2));
    const volume = Math.floor(600_000 + ((index * 971) % 230_000));

    output.push({
      timestamp: Math.floor(now / 1000),
      open: Number(open.toFixed(2)),
      high,
      low,
      close,
      volume,
    });
    current = close;
  }

  return output;
}

export function getMockNews(): NewsArticle[] {
  const now = Date.now();
  return [
    {
      id: "news-1",
      title: "Apple supplier cycle points to resilient iPhone demand",
      url: "https://finance.example.com/apple-demand",
      source: "Bloomberg",
      publishedAt: new Date(now - 45 * 60 * 1000).toISOString(),
      symbols: ["AAPL", "QQQ"],
      severity: "medium",
      summary: "Supply-chain checks show steadier-than-expected premium handset demand.",
      geography: "US",
    },
    {
      id: "news-2",
      title: "Bitcoin volatility cools as ETF inflows stabilize",
      url: "https://finance.example.com/bitcoin-volatility",
      source: "CoinDesk",
      publishedAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
      symbols: ["BTC", "ETH"],
      severity: "low",
      summary: "Institutional flows narrowed intraday swings during the US trading session.",
      geography: "GLOBAL",
    },
    {
      id: "news-3",
      title: "Fed speakers emphasize data dependence into summer",
      url: "https://finance.example.com/fed-data-dependence",
      source: "Reuters",
      publishedAt: new Date(now - 3.5 * 60 * 60 * 1000).toISOString(),
      symbols: ["SPY", "QQQ", "GLD"],
      severity: "high",
      summary: "Rate-path uncertainty remains elevated after mixed inflation components.",
      geography: "US",
    },
    {
      id: "news-4",
      title: "Microsoft unveils enterprise AI features for cloud customers",
      url: "https://finance.example.com/microsoft-ai-cloud",
      source: "CNBC",
      publishedAt: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
      symbols: ["MSFT"],
      severity: "medium",
      summary: "New copilots and automation tools target Fortune 500 productivity use-cases.",
      geography: "GLOBAL",
    },
    {
      id: "news-5",
      title: "Tesla margins in focus ahead of delivery guidance update",
      url: "https://finance.example.com/tesla-margin-watch",
      source: "Yahoo Finance",
      publishedAt: new Date(now - 7 * 60 * 60 * 1000).toISOString(),
      symbols: ["TSLA"],
      severity: "high",
      summary: "Analysts adjust estimates as discounting pressures persist across key markets.",
      geography: "EU",
    },
    {
      id: "news-6",
      title: "Amazon logistics optimization boosts fulfillment speed",
      url: "https://finance.example.com/amazon-logistics",
      source: "WSJ",
      publishedAt: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
      symbols: ["AMZN"],
      severity: "low",
      summary: "Network updates reduced average shipping times in major metro regions.",
      geography: "US",
    },
    {
      id: "news-7",
      title: "Gold steadies as dollar slips after bond auction",
      url: "https://finance.example.com/gold-dollar-auction",
      source: "MarketWatch",
      publishedAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
      symbols: ["GLD"],
      severity: "medium",
      summary: "Safe-haven bids balanced by easing geopolitical rhetoric.",
      geography: "GLOBAL",
    },
    {
      id: "news-8",
      title: "Alphabet cloud bookings accelerate in enterprise channels",
      url: "https://finance.example.com/alphabet-cloud-bookings",
      source: "Barron's",
      publishedAt: new Date(now - 12 * 60 * 60 * 1000).toISOString(),
      symbols: ["GOOGL"],
      severity: "medium",
      summary: "Large deal wins in analytics and cybersecurity offset ad-cycle concerns.",
      geography: "US",
    },
    {
      id: "news-9",
      title: "Nasdaq breadth improves with semis and software leadership",
      url: "https://finance.example.com/nasdaq-breadth",
      source: "TradingView",
      publishedAt: new Date(now - 15 * 60 * 60 * 1000).toISOString(),
      symbols: ["QQQ", "MSFT", "AAPL"],
      severity: "low",
      summary: "Participation widened for a third session, supporting trend continuation signals.",
      geography: "US",
    },
    {
      id: "news-10",
      title: "Ethereum developers outline next scaling milestones",
      url: "https://finance.example.com/ethereum-scaling",
      source: "The Block",
      publishedAt: new Date(now - 20 * 60 * 60 * 1000).toISOString(),
      symbols: ["ETH"],
      severity: "medium",
      summary: "Roadmap updates focus on throughput and fee consistency across rollups.",
      geography: "GLOBAL",
    },
  ];
}

export function getMockWatchlists(): Watchlist[] {
  return [
    {
      id: "wl-1",
      name: "Core Tech",
      description: "High-conviction growth names",
      isDefault: true,
      assets: [
        { symbol: "AAPL", notes: "Earnings setup", addedAt: new Date().toISOString() },
        { symbol: "MSFT", notes: "AI momentum", addedAt: new Date().toISOString() },
        { symbol: "GOOGL", notes: "Cloud growth", addedAt: new Date().toISOString() },
      ],
    },
    {
      id: "wl-2",
      name: "Macro Hedges",
      description: "Index and commodity hedge basket",
      assets: [
        { symbol: "SPY", notes: "Risk proxy", addedAt: new Date().toISOString() },
        { symbol: "GLD", notes: "Rates uncertainty hedge", addedAt: new Date().toISOString() },
      ],
    },
  ];
}

export function getMockTrades(): Trade[] {
  return [
    {
      id: "tr-1",
      symbol: "AAPL",
      entryPrice: 179.4,
      exitPrice: 184.1,
      quantity: 40,
      entryDate: "2026-04-01",
      exitDate: "2026-04-10",
      outcome: "win",
      pnl: 188,
      emotion: "confident",
      strategy: "breakout",
    },
    {
      id: "tr-2",
      symbol: "TSLA",
      entryPrice: 236,
      quantity: 15,
      entryDate: "2026-04-09",
      outcome: "open",
      pnl: -72,
      emotion: "cautious",
      strategy: "mean reversion",
    },
    {
      id: "tr-3",
      symbol: "BTC",
      entryPrice: 64900,
      exitPrice: 67000,
      quantity: 0.35,
      entryDate: "2026-04-02",
      exitDate: "2026-04-13",
      outcome: "win",
      pnl: 735,
      emotion: "disciplined",
      strategy: "trend follow",
    },
  ];
}

export function getMockAlerts(): Alert[] {
  return [
    {
      id: "alert-1",
      symbol: "AAPL",
      alertType: "price",
      condition: "price > 190",
      isActive: true,
    },
    {
      id: "alert-2",
      symbol: "BTC",
      alertType: "indicator",
      condition: "RSI(14) > 70",
      isActive: true,
    },
  ];
}

export function getMockCommitteeMessages(symbol = "SPY"): CommitteeMessage[] {
  return [
    {
      id: "cm-1",
      role: "assistant",
      content: `${symbol} momentum remains constructive, but short-term overbought conditions suggest scaling entries.`,
      timestamp: new Date(Date.now() - 75 * 60 * 1000).toISOString(),
    },
    {
      id: "cm-2",
      role: "assistant",
      content:
        "Risk committee notes elevated macro event risk in the next 24 hours. Use tighter stop placement.",
      timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    },
  ];
}

export function findAssetBySymbol(symbol: string) {
  return getMockAssets().find((asset) => asset.symbol === symbol.toUpperCase());
}

export function generateOhlcvSeries(symbol: string, _basePrice?: number, points = 100) {
  return getMockCandles(symbol, points);
}

export const MOCK_ASSETS = getMockAssets();
export const POPULAR_ASSETS = MOCK_ASSETS;
export const MOCK_NEWS = getMockNews();
export const MOCK_ARTICLES = MOCK_NEWS;
export const SAMPLE_NEWS = MOCK_NEWS;
export const MOCK_TRADES = getMockTrades();
export const SAMPLE_TRADES = MOCK_TRADES;
export const mockTrades = MOCK_TRADES;
export const mockAlerts = getMockAlerts();
export const defaultWatchlists = getMockWatchlists();
