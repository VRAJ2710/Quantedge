"use client";

import { useWatchlistStore } from "@/lib/store";
import { WatchlistItem } from "@/components/watchlist/WatchlistItem";

export function WatchlistList() {
  const watchlists = useWatchlistStore((state) => state.watchlists);
  const selectedWatchlistId = useWatchlistStore((state) => state.selectedWatchlistId);

  const selectedWatchlist =
    watchlists.find((watchlist) => watchlist.id === selectedWatchlistId) ?? watchlists[0];

  if (!selectedWatchlist) {
    return <p className="text-sm text-text-muted">No watchlists available.</p>;
  }

  return (
    <div className="space-y-3">
      {selectedWatchlist.assets.map((asset) => (
        <WatchlistItem
          key={asset.symbol}
          watchlistId={selectedWatchlist.id}
          symbol={asset.symbol}
          notes={asset.notes}
        />
      ))}
      {selectedWatchlist.assets.length === 0 ? (
        <p className="text-sm text-text-muted">No assets in this watchlist yet.</p>
      ) : null}
    </div>
  );
}
