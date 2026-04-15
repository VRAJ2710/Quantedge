"use client";

import { useUIStore } from "@/lib/store";
import { NewsFeed } from "@/components/news/NewsFeed";
import { AICommittee } from "@/components/committee/AICommittee";
import { AlertPanel } from "@/components/alerts/AlertPanel";
import { Card } from "@/components/common/Card";

export function RightRail() {
  const { rightRailView } = useUIStore();
  const selectedSymbol = useUIStore((state) => state.selectedSymbol);

  return (
    <aside className="w-full border-t border-hover-bg bg-secondary-bg p-3 lg:h-[calc(100vh-56px)] lg:w-96 lg:border-l lg:border-t-0 lg:overflow-y-auto">
      {rightRailView === "committee" && <AICommittee symbol={selectedSymbol} />}
      {rightRailView === "news" && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
            News Feed {selectedSymbol ? `for ${selectedSymbol}` : ""}
          </h2>
          <NewsFeed symbol={selectedSymbol || undefined} />
        </div>
      )}
      {rightRailView === "alerts" && <AlertPanel />}
      {rightRailView === "notes" && (
        <Card title="Quick Notes" subtitle={selectedSymbol ? `On ${selectedSymbol}` : "No asset selected"}>
          <textarea
            aria-label="Quick notes"
            className="h-44 w-full resize-none rounded-md border border-hover-bg bg-deep-navy p-3 text-sm text-text-primary outline-none transition focus:border-info"
            placeholder={
              selectedSymbol
                ? `Capture your thesis, support/resistance, and invalidation for ${selectedSymbol}.`
                : "Select an asset to write notes."
            }
          />
        </Card>
      )}
    </aside>
  );
}
