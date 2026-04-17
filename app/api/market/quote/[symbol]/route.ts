import { NextRequest, NextResponse } from "next/server";

import { getMockQuote } from "@/lib/mock-data";
import { fetchFinnhubQuote, FinnhubError, hasFinnhubApiKey } from "@/lib/market-api";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> },
) {
  const { symbol: rawSymbol } = await params;
  const symbol = rawSymbol.toUpperCase();

  if (!hasFinnhubApiKey()) {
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

  try {
    const quote = await fetchFinnhubQuote(symbol);
    if (!quote) {
      return NextResponse.json({ message: `Symbol ${symbol} not found` }, { status: 404 });
    }

    const mockQuote = getMockQuote(symbol);

    return NextResponse.json({
      symbol,
      price: quote.price,
      change: quote.change,
      changePercent: quote.changePercent,
      open: quote.open,
      high: quote.high,
      low: quote.low,
      volume: mockQuote?.volume ?? 0,
      marketCap: quote.marketCap || mockQuote?.marketCap || 0,
      timestamp: new Date(quote.timestamp * 1000).toISOString(),
    });
  } catch (error) {
    if (error instanceof FinnhubError && error.status === 429) {
      return NextResponse.json(
        { message: "Finnhub rate limit reached. Please retry shortly." },
        { status: 429 },
      );
    }

    return NextResponse.json(
      { message: `Failed to fetch quote for ${symbol}` },
      { status: 502 },
    );
  }
}
