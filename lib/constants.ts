import type { Timeframe } from "@/lib/types";

export const API_ENDPOINTS = {
  marketQuote: "/api/market/quote",
  marketHistorical: "/api/market/historical",
  marketSearch: "/api/market/search",
  news: "/api/news",
  watchlists: "/api/watchlists",
  auth: "/api/auth",
} as const;

export const TIMEFRAMES: Timeframe[] = ["1m", "5m", "1h", "1d", "1w"];

export const INDICATORS = [
  { key: "rsi", label: "RSI (14)" },
  { key: "macd", label: "MACD (12,26,9)" },
  { key: "bollinger", label: "Bollinger Bands (20,2)" },
] as const;

export const RIGHT_RAIL_VIEWS = ["committee", "news", "alerts", "notes"] as const;
