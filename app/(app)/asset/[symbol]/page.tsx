import { AddToWatchlist } from "@/components/watchlist/AddToWatchlist";
import { AssetInfo } from "@/components/asset/AssetInfo";
import { Card } from "@/components/common/Card";
import { IndicatorSelector } from "@/components/chart/IndicatorSelector";
import { TimeframeSelector } from "@/components/chart/TimeframeSelector";
import { TradingViewChart } from "@/components/chart/TradingViewChart";
import { NewsFeed } from "@/components/news/NewsFeed";
import { getMockAssets, getMockNews, getMockQuote } from "@/lib/mock-data";
import { notFound } from "next/navigation";

type AssetDetailPageProps = {
  params: Promise<{ symbol: string }>;
};

export default async function AssetDetailPage({ params }: AssetDetailPageProps) {
  const { symbol } = await params;
  const normalizedSymbol = symbol.toUpperCase();
  const asset = getMockAssets().find((item) => item.symbol === normalizedSymbol);
  if (!asset) {
    notFound();
  }

  const quote = getMockQuote(normalizedSymbol);
  if (!quote) {
    notFound();
  }

  const relatedNews = getMockNews().filter((item) =>
    item.symbols.includes(normalizedSymbol),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-text-muted">Asset</p>
          <h1 className="text-2xl font-semibold text-text-primary">
            {asset.name} ({asset.symbol})
          </h1>
        </div>
        <AddToWatchlist symbol={asset.symbol} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <Card
          title="Chart Analysis"
          description="Candlestick view with indicator overlays and timeframe controls"
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <TimeframeSelector />
              <IndicatorSelector />
            </div>
            <TradingViewChart symbol={asset.symbol} />
          </div>
        </Card>

        <AssetInfo quote={quote} />
      </div>

      <Card title="Latest News">
        <NewsFeed symbol={relatedNews.length ? asset.symbol : undefined} />
      </Card>
    </div>
  );
}
