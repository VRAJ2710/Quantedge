import { NextRequest, NextResponse } from "next/server";

import { getMockNews } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const symbols = searchParams.get("symbols");
  const severity = searchParams.get("severity");
  const sources = searchParams.get("sources");
  const limit = Number(searchParams.get("limit") ?? "20");

  let data = getMockNews();

  if (symbols) {
    const symbolSet = new Set(
      symbols
        .split(",")
        .map((item) => item.trim().toUpperCase())
        .filter(Boolean),
    );
    data = data.filter((article) =>
      article.symbols.some((symbol) => symbolSet.has(symbol.toUpperCase())),
    );
  }

  if (severity) {
    data = data.filter((article) => article.severity === severity);
  }

  if (sources) {
    const sourceSet = new Set(
      sources
        .split(",")
        .map((source) => source.trim().toLowerCase())
        .filter(Boolean),
    );
    data = data.filter((article) => sourceSet.has(article.source.toLowerCase()));
  }

  return NextResponse.json(data.slice(0, Math.max(1, limit)));
}
