import { NextRequest, NextResponse } from "next/server";

import { getMockQuote } from "@/lib/mock-data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> },
) {
  const { symbol } = await params;
  const quote = getMockQuote(symbol);

  if (!quote) {
    return NextResponse.json(
      { message: `Symbol ${symbol.toUpperCase()} not found` },
      { status: 404 },
    );
  }

  return NextResponse.json({
    symbol: quote.symbol,
    price: quote.price,
    change: quote.change,
    changePercent: quote.changePercent,
    open: quote.open,
    high: quote.high,
    low: quote.low,
    volume: quote.volume,
    marketCap: quote.marketCap,
    timestamp: quote.timestamp,
  });
}
