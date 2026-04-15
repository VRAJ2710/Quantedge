export type SubscriptionTier = "free" | "pro" | "enterprise";

export interface User {
  id: string;
  email: string;
  displayName: string;
  tier: SubscriptionTier;
}

export interface Asset {
  symbol: string;
  name: string;
  exchange: string;
  type: "stock" | "crypto" | "etf" | "commodity";
}

export interface MarketQuote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  volume: number;
  marketCap: number;
  timestamp: string;
}

export interface Candle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type Timeframe = "1m" | "5m" | "1h" | "1d" | "1w";

export type IndicatorKey = "rsi" | "macd" | "bollinger";

export interface WatchlistAsset {
  symbol: string;
  notes?: string;
  addedAt: string;
}

export interface Watchlist {
  id: string;
  name: string;
  description?: string;
  isDefault?: boolean;
  assets: WatchlistAsset[];
}

export type NewsSeverity = "low" | "medium" | "high";

export interface NewsArticle {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  symbols: string[];
  severity: NewsSeverity;
  summary: string;
  geography: "US" | "EU" | "ASIA" | "GLOBAL";
}

export interface Trade {
  id: string;
  symbol: string;
  entryPrice: number;
  exitPrice?: number;
  quantity: number;
  entryDate: string;
  exitDate?: string;
  outcome: "win" | "loss" | "breakeven" | "open";
  pnl: number;
  emotion: string;
  strategy: string;
}

export interface Alert {
  id: string;
  symbol: string;
  alertType: "price" | "volume" | "indicator";
  condition: string;
  isActive: boolean;
  triggeredAt?: string;
}

export interface CommitteeMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
}
