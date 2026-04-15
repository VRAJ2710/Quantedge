import { AssetSearch } from "@/components/asset/AssetSearch";
import { PriceTicker } from "@/components/asset/PriceTicker";
import { Card } from "@/components/common/Card";
import { HoldingsTable } from "@/components/portfolio/HoldingsTable";
import { getMockQuotes, MOCK_TRADES } from "@/lib/mock-data";
import { formatPercent, formatPrice } from "@/lib/utils";

const marketQuotes = getMockQuotes();
const sortedByPerformance = [...marketQuotes].sort(
  (a, b) => b.changePercent - a.changePercent,
);

const gainers = sortedByPerformance.slice(0, 3);
const losers = sortedByPerformance.slice(-3).reverse();

const recentTrades = [...MOCK_TRADES].slice(-3).reverse();

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <Card title="Quick Asset Search">
          <AssetSearch />
        </Card>
        <Card title="Market Pulse">
          <div className="space-y-2">
            {marketQuotes.slice(0, 6).map((quote) => (
              <PriceTicker key={quote.symbol} quote={quote} />
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Top Gainers">
          <div className="space-y-3">
            {gainers.map((asset) => (
              <div
                key={asset.symbol}
                className="flex items-center justify-between rounded border border-hover-bg bg-secondary-bg/40 px-3 py-2 text-sm"
              >
                <span className="font-semibold text-text-primary">
                  {asset.symbol}
                </span>
                <span className="font-mono text-text-primary">
                  {formatPrice(asset.price)}
                </span>
                <span className="font-mono text-success">
                  {formatPercent(asset.changePercent)}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Top Losers">
          <div className="space-y-3">
            {losers.map((asset) => (
              <div
                key={asset.symbol}
                className="flex items-center justify-between rounded border border-hover-bg bg-secondary-bg/40 px-3 py-2 text-sm"
              >
                <span className="font-semibold text-text-primary">
                  {asset.symbol}
                </span>
                <span className="font-mono text-text-primary">
                  {formatPrice(asset.price)}
                </span>
                <span className="font-mono text-danger">
                  {formatPercent(asset.changePercent)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Portfolio Holdings Snapshot">
        <HoldingsTable />
      </Card>

      <Card title="Recent Trades Summary">
        <div className="space-y-3">
          {recentTrades.map((trade) => (
            <div
              key={trade.id}
              className="grid grid-cols-2 gap-2 rounded border border-hover-bg bg-secondary-bg/40 px-3 py-2 text-sm md:grid-cols-5"
            >
              <span className="font-semibold text-text-primary">
                {trade.symbol}
              </span>
              <span className="font-mono text-text-secondary">
                Qty: {trade.quantity}
              </span>
              <span className="font-mono text-text-secondary">
                Entry: {formatPrice(trade.entryPrice)}
              </span>
              <span className="font-mono text-text-secondary">
                Exit: {trade.exitPrice ? formatPrice(trade.exitPrice) : "--"}
              </span>
              <span
                className={`font-mono ${trade.pnl >= 0 ? "text-success" : "text-danger"}`}
              >
                {trade.pnl >= 0 ? "+" : ""}
                {trade.pnl.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
