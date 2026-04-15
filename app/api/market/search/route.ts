import { NextRequest, NextResponse } from "next/server";

import { getMockAssets, getMockQuote } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.toLowerCase().trim() ?? "";

  if (!query) {
    return NextResponse.json([]);
  }

  const result = getMockAssets()
    .filter(
    (asset) =>
      asset.symbol.toLowerCase().includes(query) ||
      asset.name.toLowerCase().includes(query),
    )
    .map((asset) => {
      const quote = getMockQuote(asset.symbol);
      return {
        symbol: asset.symbol,
        name: asset.name,
        exchange: asset.exchange,
        type: asset.type,
        price: quote?.price ?? 0,
        changePercent: quote?.changePercent ?? 0,
      };
    });

  return NextResponse.json(result);
}
