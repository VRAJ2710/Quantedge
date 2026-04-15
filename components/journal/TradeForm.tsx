"use client";

import { useForm } from "react-hook-form";

import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";

type TradeFormValues = {
  symbol: string;
  entryPrice: number;
  quantity: number;
  strategy: string;
  notes: string;
};

export function TradeForm() {
  const { register, reset, handleSubmit } = useForm<TradeFormValues>({
    defaultValues: {
      symbol: "",
      strategy: "",
      notes: "",
      entryPrice: 0,
      quantity: 0,
    },
  });

  const onSubmit = (values: TradeFormValues) => {
    // Placeholder for API integration.
    console.info("Trade submitted", values);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 rounded-lg border border-hover-bg bg-card-bg p-4"
    >
      <h3 className="text-sm font-semibold text-text-primary">Log New Trade</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input aria-label="Trade symbol" placeholder="Symbol" {...register("symbol")} />
        <Input
          aria-label="Entry price"
          placeholder="Entry price"
          type="number"
          step="0.01"
          {...register("entryPrice", { valueAsNumber: true })}
        />
        <Input
          aria-label="Quantity"
          placeholder="Quantity"
          type="number"
          step="0.01"
          {...register("quantity", { valueAsNumber: true })}
        />
        <Input aria-label="Strategy" placeholder="Strategy" {...register("strategy")} />
      </div>
      <textarea
        aria-label="Trade notes"
        placeholder="Notes"
        className="h-24 w-full rounded-md border border-hover-bg bg-deep-navy px-3 py-2 text-sm text-text-primary outline-none transition focus:border-info"
        {...register("notes")}
      />
      <Button type="submit" className="w-full">
        Save Trade
      </Button>
    </form>
  );
}
