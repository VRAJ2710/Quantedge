"use client";

import { useQuery } from "@tanstack/react-query";
import { API_ENDPOINTS } from "@/lib/constants";
import type { Candle, MarketQuote, NewsArticle } from "@/lib/types";
import { apiClient } from "@/lib/api-client";

export function useQuote(symbol: string) {
  return useQuery({
    queryKey: ["quote", symbol],
    queryFn: () =>
      apiClient<MarketQuote>(`${API_ENDPOINTS.marketQuote}/${encodeURIComponent(symbol)}`),
    enabled: Boolean(symbol),
    staleTime: 60_000,
    refetchInterval: 30_000,
  });
}

export function useHistorical(symbol: string, period: string) {
  return useQuery({
    queryKey: ["historical", symbol, period],
    queryFn: () =>
      apiClient<Candle[]>(
        `${API_ENDPOINTS.marketHistorical}/${encodeURIComponent(symbol)}?period=${period}&interval=1h`,
      ),
    enabled: Boolean(symbol),
    staleTime: 300_000,
  });
}

export const useMarketHistorical = useHistorical;

export function useNews(symbol?: string) {
  const search = symbol ? `?symbols=${encodeURIComponent(symbol)}` : "";
  return useQuery({
    queryKey: ["news", symbol ?? "all"],
    queryFn: () => apiClient<NewsArticle[]>(`${API_ENDPOINTS.news}${search}`),
    staleTime: 120_000,
  });
}
