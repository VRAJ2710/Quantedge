import type { MarketQuote } from "@/lib/types";
import { formatCompact, formatCurrency } from "@/lib/utils";

export function AssetInfo({ quote }: { quote: MarketQuote }) {
  return (
    <div className="grid grid-cols-2 gap-3 rounded-lg border border-hover-bg bg-card-bg p-4 md:grid-cols-3">
      <InfoCell label="Last Price" value={formatCurrency(quote.price)} />
      <InfoCell label="Open" value={formatCurrency(quote.open)} />
      <InfoCell label="High" value={formatCurrency(quote.high)} />
      <InfoCell label="Low" value={formatCurrency(quote.low)} />
      <InfoCell label="Volume" value={formatCompact(quote.volume)} />
      <InfoCell label="Market Cap" value={formatCompact(quote.marketCap)} />
    </div>
  );
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded bg-secondary-bg p-3">
      <p className="text-xs uppercase tracking-wide text-text-muted">{label}</p>
      <p className="mt-1 font-mono text-sm text-text-primary">{value}</p>
    </div>
  );
}
