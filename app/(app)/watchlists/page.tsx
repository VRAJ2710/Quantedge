"use client";

import { useState } from "react";
import { WatchlistList } from "@/components/watchlist/WatchlistList";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useWatchlistStore } from "@/lib/store";
import { getMockAssets } from "@/lib/mock-data";

export default function WatchlistsPage() {
  const watchlists = useWatchlistStore((state) => state.watchlists);
  const createWatchlist = useWatchlistStore((state) => state.createWatchlist);
  const addAsset = useWatchlistStore((state) => state.addAsset);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const assets = getMockAssets();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-white">Watchlists</h1>
      </div>

      <Card title="Create Watchlist" description="Build custom asset buckets for your strategy.">
        <div className="grid gap-3 md:grid-cols-3">
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Name"
            aria-label="Watchlist name"
          />
          <Input
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Description"
            aria-label="Watchlist description"
          />
          <Button
            onClick={() => {
              if (!name.trim()) {
                return;
              }
              createWatchlist(name.trim(), description.trim() || undefined);
              setName("");
              setDescription("");
            }}
            className="md:justify-self-end"
          >
            Create
          </Button>
        </div>
      </Card>

      <Card title="Quick Add Popular Assets">
        <div className="flex flex-wrap gap-2">
          {assets.slice(0, 8).map((asset) => (
            <Button
              key={asset.symbol}
              variant="ghost"
              onClick={() => addAsset(watchlists[0]?.id ?? "", asset.symbol)}
              disabled={!watchlists[0]}
            >
              + {asset.symbol}
            </Button>
          ))}
        </div>
      </Card>

      <WatchlistList />
    </div>
  );
}
