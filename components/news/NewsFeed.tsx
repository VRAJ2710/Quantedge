"use client";

import { useMemo } from "react";
import { useNews } from "@/lib/hooks";
import { useFiltersStore } from "@/lib/store";
import { Loading } from "@/components/common/Loading";
import { NewsCard } from "@/components/news/NewsCard";

export function NewsFeed({ symbol }: { symbol?: string }) {
  const { data, isPending, error } = useNews(symbol);
  const sourceTiers = useFiltersStore((state) => state.newsSourceTiers);

  const filtered = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.filter((article) => sourceTiers.includes(article.source));
  }, [data, sourceTiers]);

  if (isPending) {
    return <Loading label="Loading market news..." />;
  }

  if (error) {
    return <p className="text-sm text-accent-red">Failed to load news feed.</p>;
  }

  return (
    <div className="space-y-2">
      {filtered.map((article) => (
        <NewsCard key={article.id} article={article} />
      ))}
      {filtered.length === 0 ? <p className="text-sm text-text-muted">No news matched current filters.</p> : null}
    </div>
  );
}
