"use client";

import { useState } from "react";
import { Bell } from "lucide-react";

import { Card } from "@/components/common/Card";
import { getMockAlerts } from "@/lib/mock-data";

export function AlertPanel() {
  const [activeAlerts] = useState(() =>
    getMockAlerts().filter((alert) => alert.isActive),
  );

  return (
    <Card title="Active Alerts">
      {activeAlerts.length > 0 ? (
        <ul className="space-y-2">
          {activeAlerts.map((alert) => (
            <li
              key={alert.id}
              className="rounded-md border border-hover-bg bg-deep-navy px-3 py-2 text-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-warning" />
                  <span className="font-semibold text-text-primary">{alert.symbol}</span>
                </div>
                <span className="uppercase text-xs text-text-secondary">{alert.alertType}</span>
              </div>
              <p className="mt-1 text-text-secondary">{alert.condition}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-text-secondary">No active alerts.</p>
      )}
    </Card>
  );
}
