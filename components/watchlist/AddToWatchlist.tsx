"use client";

import { useMemo } from "react";
import { useWatchlistStore } from "@/lib/store";
import { Button } from "@/components/common/Button";
import { Select } from "@/components/common/Select";

export function AddToWatchlist({ symbol }: { symbol: string }) {
  const watchlists = useWatchlistStore((state) => state.watchlists);
  const selectedWatchlistId = useWatchlistStore((state) => state.selectedWatchlistId);
  const setSelectedWatchlistId = useWatchlistStore((state) => state.setSelectedWatchlistId);
  const addAsset = useWatchlistStore((state) => state.addAsset);

  const defaultId = useMemo(() => selectedWatchlistId ?? watchlists[0]?.id ?? "", [selectedWatchlistId, watchlists]);

  return (
    <div className="flex items-center gap-2">
      <Select
        aria-label="Select watchlist"
        value={defaultId}
        onChange={(event) => setSelectedWatchlistId(event.target.value)}
      >
        {watchlists.map((watchlist) => (
          <option key={watchlist.id} value={watchlist.id}>
            {watchlist.name}
          </option>
        ))}
      </Select>
      <Button
        onClick={() => {
          if (defaultId) {
            addAsset(defaultId, symbol);
          }
        }}
      >
        Add to Watchlist
      </Button>
    </div>
  );
}
