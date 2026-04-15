import { clsx } from "clsx";
import type { Candle } from "@/lib/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return clsx(classes);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value > 100 ? 2 : 4,
  }).format(value);
}

export function formatPrice(value: number): string {
  return formatCurrency(value);
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDateTime(dateISO: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateISO));
}

export function formatRelativeTime(dateISO: string): string {
  const diffMs = Date.now() - new Date(dateISO).getTime();
  const diffMinutes = Math.max(Math.floor(diffMs / 60000), 1);
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  return `${Math.floor(diffHours / 24)}d ago`;
}

function movingAverage(values: number[], period: number): number[] {
  return values.map((_, index) => {
    if (index < period - 1) {
      return Number.NaN;
    }
    const window = values.slice(index - period + 1, index + 1);
    return window.reduce((sum, value) => sum + value, 0) / period;
  });
}

export function calculateRSI(candles: Candle[], period = 14): number | null {
  if (candles.length < period + 1) {
    return null;
  }

  const closes = candles.map((candle) => candle.close);
  let gains = 0;
  let losses = 0;

  for (let index = closes.length - period; index < closes.length; index += 1) {
    const delta = closes[index] - closes[index - 1];
    if (delta >= 0) {
      gains += delta;
    } else {
      losses += Math.abs(delta);
    }
  }

  if (losses === 0) {
    return 100;
  }

  const rs = gains / losses;
  return 100 - 100 / (1 + rs);
}

export function calculateRsiSeries(candles: Candle[], period = 14) {
  if (candles.length <= period) {
    return [] as Array<{ timestamp: number; value: number }>;
  }

  const output: Array<{ timestamp: number; value: number }> = [];
  for (let index = period; index < candles.length; index += 1) {
    const window = candles.slice(index - period, index + 1);
    const value = calculateRSI(window, period);
    if (value !== null) {
      output.push({ timestamp: candles[index].timestamp, value });
    }
  }
  return output;
}

export const calculateRsi = calculateRsiSeries;

export function calculateMACD(candles: Candle[]): number | null {
  if (candles.length < 26) {
    return null;
  }

  const closes = candles.map((candle) => candle.close);
  const ema = (period: number) => {
    const multiplier = 2 / (period + 1);
    let current = closes[0];
    for (let index = 1; index < closes.length; index += 1) {
      current = closes[index] * multiplier + current * (1 - multiplier);
    }
    return current;
  };

  return ema(12) - ema(26);
}

export function calculateBollingerBands(candles: Candle[], period = 20) {
  const closes = candles.map((candle) => candle.close);
  const averages = movingAverage(closes, period);

  return averages.map((average, index) => {
    if (Number.isNaN(average)) {
      return {
        time: candles[index].timestamp,
        upper: Number.NaN,
        middle: Number.NaN,
        lower: Number.NaN,
      };
    }

    const window = closes.slice(index - period + 1, index + 1);
    const variance =
      window.reduce((sum, value) => sum + (value - average) ** 2, 0) / period;
    const deviation = Math.sqrt(variance);

    return {
      time: candles[index].timestamp,
      upper: average + 2 * deviation,
      middle: average,
      lower: average - 2 * deviation,
    };
  });
}
