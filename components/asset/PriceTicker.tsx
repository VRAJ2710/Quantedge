import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { MarketQuote } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

export function PriceTicker({ quote }: { quote: MarketQuote }) {
  const positive = quote.change >= 0;

  return (
    <div className="flex items-center justify-between rounded-md border border-hover-bg bg-secondary-bg px-3 py-2">
      <div>
        <p className="font-semibold text-text-primary">{quote.symbol}</p>
        <p className="text-xs text-text-muted">{new Date(quote.timestamp).toLocaleTimeString()}</p>
      </div>
      <div className="text-right">
        <p className="font-mono text-sm text-text-primary">{formatCurrency(quote.price)}</p>
        <p
          className={cn(
            "inline-flex items-center gap-1 text-xs font-semibold",
            positive ? "text-accent-green" : "text-accent-red",
          )}
        >
          {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {quote.changePercent.toFixed(2)}%
        </p>
      </div>
    </div>
  );
}
