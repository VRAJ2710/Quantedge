import { Card } from "@/components/common/Card";
import { formatCurrency } from "@/lib/utils";

export function PortfolioOverview() {
  return (
    <Card title="Portfolio Overview" description="Phase 2 placeholder">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-hover-bg bg-secondary-bg p-3">
          <p className="text-xs uppercase text-text-secondary">Total Value</p>
          <p className="mt-2 text-lg font-semibold">{formatCurrency(127540.12)}</p>
        </div>
        <div className="rounded-md border border-hover-bg bg-secondary-bg p-3">
          <p className="text-xs uppercase text-text-secondary">Day P&L</p>
          <p className="mt-2 text-lg font-semibold text-success">+2.84%</p>
        </div>
        <div className="rounded-md border border-hover-bg bg-secondary-bg p-3">
          <p className="text-xs uppercase text-text-secondary">Open Positions</p>
          <p className="mt-2 text-lg font-semibold">14</p>
        </div>
      </div>
    </Card>
  );
}
