"use client";

import { mockAlerts } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";

export function AlertHistory() {
  return (
    <ul className="space-y-2">
      {mockAlerts
        .filter((alert) => alert.triggeredAt)
        .map((alert) => (
          <li key={alert.id} className="rounded-md border border-hover-bg bg-secondary-bg p-2 text-xs">
            <p className="font-semibold text-text-primary">{alert.symbol} {alert.condition}</p>
            <p className="text-text-secondary">{formatDateTime(alert.triggeredAt!)}</p>
          </li>
        ))}
      {mockAlerts.filter((alert) => alert.triggeredAt).length === 0 && (
        <li className="text-xs text-text-secondary">No historical triggers.</li>
      )}
    </ul>
  );
}
