"use client";

import { useState } from "react";
import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { INDICATORS } from "@/lib/constants";
import { useFiltersStore } from "@/lib/store";
import type { IndicatorKey } from "@/lib/types";

export function IndicatorSelector() {
  const indicators = useFiltersStore((state) => state.indicators);
  const toggleIndicator = useFiltersStore((state) => state.toggleIndicator);
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Select.Root open={open} onOpenChange={setOpen}>
        <Select.Trigger
          aria-label="Select indicators"
          className="inline-flex items-center justify-between gap-2 rounded-md border border-hover-bg bg-card-bg px-3 py-2 text-xs text-text-primary"
        >
          <span>Indicators ({indicators.length})</span>
          <ChevronDown className="h-4 w-4 text-text-secondary" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            position="popper"
            className="z-50 min-w-[220px] rounded-md border border-hover-bg bg-card-bg p-1 shadow-lg"
          >
            <Select.Viewport className="space-y-1">
              {INDICATORS.map((indicator) => {
                const active = indicators.includes(indicator.key);
                return (
                  <button
                    key={indicator.key}
                    type="button"
                    onClick={() => toggleIndicator(indicator.key as IndicatorKey)}
                    className="flex w-full items-center justify-between rounded px-2 py-2 text-left text-sm text-text-primary transition hover:bg-hover-bg"
                  >
                    <span>{indicator.label}</span>
                    {active && <Check className="h-4 w-4 text-accent-green" />}
                  </button>
                );
              })}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
