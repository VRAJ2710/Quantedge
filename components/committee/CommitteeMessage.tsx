import type { CommitteeMessage as Message } from "@/lib/types";
import { cn, formatRelativeTime } from "@/lib/utils";

export function CommitteeMessage({ message }: { message: Message }) {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={cn(
        "rounded-md p-3 text-sm",
        isAssistant ? "bg-secondary-bg text-text-primary" : "bg-info/10 text-info",
      )}
    >
      <p>{message.content}</p>
      <p className="mt-1 text-[11px] text-text-muted">{formatRelativeTime(message.timestamp)}</p>
    </div>
  );
}
