"use client";

import { PieChart } from "lucide-react";

import { Card } from "@/components/common/Card";

const allocation = [
  { label: "Technology", weight: 45, color: "bg-accent-green" },
  { label: "Crypto", weight: 20, color: "bg-info" },
  { label: "Index ETFs", weight: 25, color: "bg-warning" },
  { label: "Commodities", weight: 10, color: "bg-neutral-gray" },
];

export function AllocationChart() {
  return (
    <Card className="space-y-4">
      <div className="flex items-center gap-2">
        <PieChart className="size-4 text-neutral-gray" />
        <h3 className="text-sm font-semibold text-text-primary">Allocation Heatmap</h3>
      </div>
      <div className="space-y-3">
        {allocation.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary">{item.label}</span>
              <span className="font-mono text-text-primary">{item.weight}%</span>
            </div>
            <div className="h-2 rounded-full bg-hover-bg">
              <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.weight}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
