"use client";

import { useMemo } from "react";
import { getMockCommitteeMessages } from "@/lib/mock-data";
import { useUIStore } from "@/lib/store";
import { CommitteeMessage } from "@/components/committee/CommitteeMessage";
import { CommitteeInput } from "@/components/committee/CommitteeInput";

export function AICommittee({ symbol }: { symbol: string }) {
  const messages = useUIStore((state) => state.committeeMessages);
  const addCommitteeMessage = useUIStore((state) => state.addCommitteeMessage);

  const mergedMessages = useMemo(
    () => [...getMockCommitteeMessages(symbol), ...messages],
    [messages, symbol],
  );

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="space-y-2 overflow-y-auto pr-1">
        {mergedMessages.map((message) => (
          <CommitteeMessage key={message.id} message={message} />
        ))}
      </div>
      <CommitteeInput
        onSend={(prompt) => {
          const timestamp = new Date().toISOString();
          addCommitteeMessage({
            id: `user-${Date.now()}`,
            role: "user",
            content: prompt,
            timestamp,
          });
          addCommitteeMessage({
            id: `assistant-${Date.now() + 1}`,
            role: "assistant",
            content: `Committee view on ${symbol}: momentum is mixed. Confirm trend with volume expansion and keep risk capped at 1%.`,
            timestamp: new Date(Date.now() + 500).toISOString(),
          });
        }}
      />
    </div>
  );
}
