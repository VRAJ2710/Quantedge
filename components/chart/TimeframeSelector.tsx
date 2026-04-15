"use client";

import { TIMEFRAMES } from "@/lib/constants";
import { useFiltersStore } from "@/lib/store";
import { Button } from "@/components/common/Button";

export function TimeframeSelector() {
  const timeframe = useFiltersStore((state) => state.timeframe);
  const setTimeframe = useFiltersStore((state) => state.setTimeframe);

  return (
    <div className="flex flex-wrap gap-2">
      {TIMEFRAMES.map((value) => (
        <Button
          key={value}
          variant={timeframe === value ? "primary" : "ghost"}
          className="px-2 py-1 text-xs"
          onClick={() => setTimeframe(value)}
          aria-label={`Switch to ${value} timeframe`}
        >
          {value}
        </Button>
      ))}
    </div>
  );
}
