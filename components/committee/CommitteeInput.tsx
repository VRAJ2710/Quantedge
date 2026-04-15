"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";

export function CommitteeInput({ onSend }: { onSend: (prompt: string) => void }) {
  const [value, setValue] = useState("");

  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const trimmed = value.trim();
        if (!trimmed) {
          return;
        }
        onSend(trimmed);
        setValue("");
      }}
    >
      <Input
        value={value}
        placeholder="Ask the committee..."
        aria-label="Ask AI committee"
        onChange={(event) => setValue(event.target.value)}
      />
      <Button type="submit" aria-label="Send message">
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
