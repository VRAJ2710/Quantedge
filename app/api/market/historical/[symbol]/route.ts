import { NextRequest, NextResponse } from "next/server";

import { getMockAssets, getMockCandles } from "@/lib/mock-data";
import { fetchFinnhubHistorical, FinnhubError, hasFinnhubApiKey } from "@/lib/market-api";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> },
) {
  const { symbol: rawSymbol } = await params;
  const symbol = rawSymbol.toUpperCase();
  const searchParams = request.nextUrl.searchParams;
  const period = searchParams.get("period") ?? "1d";
  const interval = searchParams.get("interval") ?? "1h";

  if (!hasFinnhubApiKey()) {
    const asset = getMockAssets().find((item) => item.symbol === symbol);
    if (!asset) {
      return NextResponse.json({ error: `No historical data for ${symbol}` }, { status: 404 });
    }

    const pointsByPeriod: Record<string, number> = {
      "1m": 60,
      "5m": 80,
      "1h": 100,
      "1d": 120,
      "1w": 150,
    };
    const points = pointsByPeriod[period] ?? 100;
    const candles = getMockCandles(symbol, points).map((candle) => ({
      timestamp: candle.timestamp,
      open: candle.open,
      high: candle.high,
      low: candle.low,
      close: candle.close,
      volume: candle.volume,
      interval,
    }));

    return NextResponse.json(candles);
  }

  try {
    const candles = await fetchFinnhubHistorical(symbol, period, interval);
    if (candles.length === 0) {
      return NextResponse.json({ error: `No historical data for ${symbol}` }, { status: 404 });
    }

    return NextResponse.json(
      candles.map((candle) => ({
        timestamp: candle.timestamp,
        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close,
        volume: candle.volume,
        interval,
      })),
    );
  } catch (error) {
    if (error instanceof FinnhubError && error.status === 429) {
      return NextResponse.json(
        { error: "Finnhub rate limit reached. Please retry shortly." },
        { status: 429 },
      );
    }

    return NextResponse.json(
      { error: `Failed to fetch historical data for ${symbol}` },
      { status: 502 },
    );
  }
}
