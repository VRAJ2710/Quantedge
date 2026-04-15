import Link from "next/link";
import type { Asset, MarketQuote } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function AssetCard({ asset, quote }: { asset: Asset; quote?: MarketQuote }) {
  return (
    <Link
      href={`/asset/${asset.symbol}`}
      className="block rounded-lg border border-hover-bg bg-card-bg p-4 transition hover:bg-hover-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info"
      aria-label={`Open ${asset.symbol} asset page`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">{asset.name}</h3>
          <p className="text-xs text-text-secondary">
            {asset.symbol} • {asset.exchange}
          </p>
        </div>
        {quote ? (
          <div className="text-right">
            <p className="font-mono text-sm text-text-primary">{formatCurrency(quote.price)}</p>
            <p className={quote.change >= 0 ? "text-xs text-accent-green" : "text-xs text-accent-red"}>
              {quote.changePercent.toFixed(2)}%
            </p>
          </div>
        ) : null}
      </div>
    </Link>
  );
}
