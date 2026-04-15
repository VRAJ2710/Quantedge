import type { NewsArticle } from "@/lib/types";
import { cn, formatRelativeTime } from "@/lib/utils";

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="block rounded-md border border-hover-bg bg-secondary-bg p-3 transition hover:bg-hover-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs text-text-secondary">{article.source}</span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
            article.severity === "high" && "bg-accent-red/20 text-accent-red",
            article.severity === "medium" && "bg-warning/20 text-warning",
            article.severity === "low" && "bg-info/20 text-info",
          )}
        >
          {article.severity}
        </span>
      </div>
      <h4 className="line-clamp-2 text-sm font-semibold text-text-primary">{article.title}</h4>
      <p className="mt-1 line-clamp-2 text-xs text-text-muted">{article.summary}</p>
      <p className="mt-2 text-[11px] text-text-muted">{formatRelativeTime(article.publishedAt)}</p>
    </a>
  );
}
