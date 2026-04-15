import { AllocationChart } from "@/components/portfolio/AllocationChart";
import { HoldingsTable } from "@/components/portfolio/HoldingsTable";
import { PortfolioOverview } from "@/components/portfolio/PortfolioOverview";

export default function PortfolioPage() {
  return (
    <section className="space-y-4">
      <PortfolioOverview />
      <AllocationChart />
      <HoldingsTable />
    </section>
  );
}
