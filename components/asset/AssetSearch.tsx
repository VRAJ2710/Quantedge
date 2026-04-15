"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { getMockAssets, getMockQuotes } from "@/lib/mock-data";
import { Input } from "@/components/common/Input";
import { formatCurrency } from "@/lib/utils";

interface AssetSearchProps {
  compact?: boolean;
  onSymbolSelected?: (symbol: string) => void;
}

export function AssetSearch({ compact, onSymbolSelected }: AssetSearchProps) {
  const assets = getMockAssets();
  const quotes = getMockQuotes();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) {
      return [];
    }

    const normalized = query.trim().toLowerCase();
    return assets
      .filter(
        (asset) =>
          asset.symbol.toLowerCase().includes(normalized) ||
          asset.name.toLowerCase().includes(normalized),
      )
      .slice(0, 8);
  }, [assets, query]);

  return (
    <div className="relative w-full">
      <label htmlFor="asset-search" className="sr-only">
        Search assets
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
      <Input
        id="asset-search"
        placeholder="Search symbols, companies, ETFs..."
        className="pl-9"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {results.length > 0 ? (
        <ul
          className="absolute z-30 mt-2 w-full overflow-hidden rounded-md border border-hover-bg bg-secondary-bg"
          role="listbox"
          aria-label="Search results"
        >
          {results.map((asset) => {
            const quote = quotes.find((entry) => entry.symbol === asset.symbol);
            return (
              <li key={asset.symbol}>
                <Link
                  href={`/asset/${asset.symbol}`}
                  onClick={() => {
                    onSymbolSelected?.(asset.symbol);
                    setQuery("");
                  }}
                  className="flex items-center justify-between border-b border-hover-bg px-3 py-2 text-sm text-text-primary transition hover:bg-hover-bg"
                >
                  <span>
                    <span className="font-semibold">{asset.symbol}</span> {asset.name}
                  </span>
                  {!compact && quote ? (
                    <span className="font-mono text-xs text-text-secondary">
                      {formatCurrency(quote.price)}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
