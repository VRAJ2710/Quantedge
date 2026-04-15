import Link from "next/link";
import { ArrowUpDown } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Input } from "@/components/common/Input";
import { getMockAssets, getMockQuotes } from "@/lib/mock-data";
import { formatCompact, formatCurrency, formatPercent } from "@/lib/utils";

export default function MarketsPage() {
  const rows = getMockAssets().map((asset) => {
    const quote = getMockQuotes().find((entry) => entry.symbol === asset.symbol);
    return {
      ...asset,
      price: quote?.price ?? 0,
      changePercent: quote?.changePercent ?? 0,
      volume: quote?.volume ?? 0,
    };
  });
  const sorted = [...rows].sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent));

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">Markets</h1>
          <p className="text-sm text-text-secondary">Search, sort, and drill into symbols.</p>
        </div>
        <div className="w-full max-w-sm">
          <Input aria-label="Filter markets" placeholder="Filter by symbol or name..." />
        </div>
      </header>
      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[680px] divide-y divide-border text-sm">
          <thead className="bg-secondary-bg text-left text-xs uppercase tracking-wide text-text-secondary">
            <tr>
              <th className="px-4 py-3 font-medium">Symbol</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">
                <span className="inline-flex items-center gap-1">
                  Change %
                  <ArrowUpDown size={14} />
                </span>
              </th>
              <th className="px-4 py-3 font-medium">Volume</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {sorted.map((asset) => (
              <tr key={asset.symbol} className="transition hover:bg-hover-bg/60">
                <td className="px-4 py-3">
                  <Link href={`/asset/${asset.symbol}`} className="font-semibold text-white hover:text-info">
                    {asset.symbol}
                  </Link>
                </td>
                <td className="px-4 py-3 text-text-secondary">{asset.name}</td>
                <td className="px-4 py-3 font-mono text-white">{formatCurrency(asset.price)}</td>
                <td className={`px-4 py-3 font-medium ${asset.changePercent >= 0 ? "text-success" : "text-danger"}`}>
                  {formatPercent(asset.changePercent)}
                </td>
                <td className="px-4 py-3 font-mono text-text-secondary">{formatCompact(asset.volume)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
