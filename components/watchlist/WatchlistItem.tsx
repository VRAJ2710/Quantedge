"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useWatchlistStore } from "@/lib/store";

export function WatchlistItem({
  watchlistId,
  symbol,
  notes,
}: {
  watchlistId: string;
  symbol: string;
  notes?: string;
}) {
  const removeAsset = useWatchlistStore((state) => state.removeAsset);
  const updateAssetNotes = useWatchlistStore((state) => state.updateAssetNotes);

  return (
    <div className="rounded-md border border-hover-bg bg-secondary-bg p-3">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-mono text-sm font-semibold text-text-primary">{symbol}</p>
        <Button
          variant="ghost"
          className="h-8 w-8 p-0"
          onClick={() => removeAsset(watchlistId, symbol)}
          aria-label={`Remove ${symbol} from watchlist`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <Input
        aria-label={`Notes for ${symbol}`}
        value={notes ?? ""}
        placeholder="Add note..."
        onChange={(event) => updateAssetNotes(watchlistId, symbol, event.target.value)}
      />
    </div>
  );
}
