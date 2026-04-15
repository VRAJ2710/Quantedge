import { Card } from "@/components/common/Card";

export function JournalEntry() {
  return (
    <Card title="Journal Entry" description="Record the context behind your trade decisions.">
      <textarea
        rows={6}
        className="w-full rounded-md border border-hover-bg bg-secondary-bg p-3 text-sm outline-none transition focus:border-info"
        placeholder="Why are you entering this trade? What invalidates the thesis?"
        aria-label="Journal entry"
      />
    </Card>
  );
}
