"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";

interface AlertFormValues {
  symbol: string;
  alertType: "price" | "volume" | "indicator";
  condition: string;
}

export function AlertForm({ onCreate }: { onCreate: (data: AlertFormValues) => void }) {
  const { register, handleSubmit, reset } = useForm<AlertFormValues>({
    defaultValues: {
      symbol: "SPY",
      alertType: "price",
      condition: "price > 560",
    },
  });

  return (
    <form
      className="space-y-2"
      onSubmit={handleSubmit((values) => {
        onCreate(values);
        reset(values);
      })}
    >
      <Input {...register("symbol")} aria-label="Alert symbol" />
      <Select {...register("alertType")} aria-label="Alert type">
        <option value="price">Price</option>
        <option value="volume">Volume</option>
        <option value="indicator">Indicator</option>
      </Select>
      <Input {...register("condition")} aria-label="Alert condition" />
      <Button type="submit" className="w-full">
        Create Alert
      </Button>
    </form>
  );
}
