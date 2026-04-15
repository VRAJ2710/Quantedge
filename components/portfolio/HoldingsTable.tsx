import { getMockAssets, getMockQuote } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const holdings = getMockAssets()
  .slice(0, 6)
  .map((asset, index) => {
    const quote = getMockQuote(asset.symbol);
    return {
      ...asset,
      quantity: 12 + index * 3,
      price: quote?.price ?? 0,
      changePercent: quote?.changePercent ?? 0,
    };
  });

export function HoldingsTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-hover-bg">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead className="bg-secondary-bg text-text-secondary">
          <tr>
            <th className="px-3 py-2 font-semibold">Asset</th>
            <th className="px-3 py-2 font-semibold">Qty</th>
            <th className="px-3 py-2 font-semibold">Price</th>
            <th className="px-3 py-2 font-semibold">Value</th>
            <th className="px-3 py-2 font-semibold">Change</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((holding) => (
            <tr key={holding.symbol} className="border-t border-hover-bg">
              <td className="px-3 py-2">
                <p className="font-semibold text-text-primary">{holding.symbol}</p>
                <p className="text-xs text-text-secondary">{holding.name}</p>
              </td>
              <td className="px-3 py-2 font-mono">{holding.quantity}</td>
              <td className="px-3 py-2 font-mono">{formatCurrency(holding.price)}</td>
              <td className="px-3 py-2 font-mono">
                {formatCurrency(holding.price * holding.quantity)}
              </td>
              <td
                className={`px-3 py-2 font-mono ${
                  holding.changePercent >= 0 ? "text-success" : "text-danger"
                }`}
              >
                {holding.changePercent.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
