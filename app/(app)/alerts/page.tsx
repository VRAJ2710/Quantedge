import { AlertPanel } from "@/components/alerts/AlertPanel";

export default function AlertsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-text-primary">Alerts</h1>
      <AlertPanel />
    </section>
  );
}
