"use client";

import { useFiltersStore } from "@/lib/store";
import { Button } from "@/components/common/Button";

const SOURCES = ["Bloomberg", "Reuters", "CNBC", "TradingView", "Yahoo Finance", "WSJ"];

export function NewsFilter() {
  const tiers = useFiltersStore((state) => state.newsSourceTiers);
  const toggle = useFiltersStore((state) => state.toggleSourceTier);

  return (
    <div className="flex flex-wrap gap-2">
      {SOURCES.map((source) => {
        const active = tiers.includes(source);
        return (
          <Button
            key={source}
            variant={active ? "secondary" : "ghost"}
            className={active ? "text-info" : ""}
            onClick={() => toggle(source)}
          >
            {source}
          </Button>
        );
      })}
    </div>
  );
}
