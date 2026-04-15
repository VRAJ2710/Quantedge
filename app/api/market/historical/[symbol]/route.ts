import { NextRequest, NextResponse } from "next/server";

import { getMockAssets, getMockCandles } from "@/lib/mock-data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> },
) {
  const { symbol: rawSymbol } = await params;
  const symbol = rawSymbol.toUpperCase();
  const searchParams = request.nextUrl.searchParams;
  const period = searchParams.get("period") ?? "1d";
  const interval = searchParams.get("interval") ?? "1h";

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
