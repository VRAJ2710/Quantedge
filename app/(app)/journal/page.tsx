import type { Metadata } from "next";
import { JournalEntry } from "@/components/journal/JournalEntry";
import { TradeForm } from "@/components/journal/TradeForm";
import { TradeHistory } from "@/components/journal/TradeHistory";
import { mockTrades } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Trading Journal | QuantEdge",
};

export default function JournalPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-text-primary">Trading Journal</h1>
      <TradeForm />
      <JournalEntry />
      <TradeHistory trades={mockTrades} />
    </div>
  );
}
