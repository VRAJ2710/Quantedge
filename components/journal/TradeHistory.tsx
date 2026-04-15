"use client";

import type { Trade } from "@/lib/types";
import { SAMPLE_TRADES } from "@/lib/mock-data";
import { formatDateTime, formatPrice } from "@/lib/utils";

export function TradeHistory({ trades = SAMPLE_TRADES }: { trades?: Trade[] }) {
  return (
    <div className="space-y-2">
      {trades.map((trade) => (
        <div
          key={trade.id}
          className="rounded-md border border-hover-bg bg-secondary-bg p-3 text-xs text-text-secondary"
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-text-primary">{trade.symbol}</span>
            <span className={trade.pnl >= 0 ? "text-success" : "text-danger"}>
              {trade.pnl >= 0 ? "+" : ""}
              {trade.pnl.toFixed(2)}
            </span>
          </div>
          <p className="mt-1">Entry {formatPrice(trade.entryPrice)}</p>
          <p>Exit {trade.exitPrice ? formatPrice(trade.exitPrice) : "--"}</p>
          <p className="mt-1">{formatDateTime(new Date(trade.entryDate).toISOString())}</p>
        </div>
      ))}
      {trades.length === 0 ? (
        <p className="text-sm text-text-muted">No trades logged yet.</p>
      ) : null}
    </div>
  );
}
