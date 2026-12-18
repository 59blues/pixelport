// ✅ Finished — same idea as Home: the page only arranges components and hands them data.
// It's a Server Component (no "use client"), so it can fetch data directly once the backend exists.
import StatCard from "@/components/ui/StatCard";
import PortfoliosHeader from "@/components/portfolios/PortfoliosHeader";
import PinnedPortfolioCard from "@/components/portfolios/PinnedPortfolioCard";
import PortfolioBrowser from "@/components/portfolios/PortfolioBrowser";
import { profileHandle, stats, pinned, portfolios } from "@/lib/mock/portfolios";

export default function PortfoliosPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10 flex flex-col gap-6">
      <PortfoliosHeader count={portfolios.length} handle={profileHandle} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <PinnedPortfolioCard portfolio={pinned} />

      {/* Everything below the pinned card is interactive (search, filter tabs),
          so it lives in one Client Component. The page stays a Server Component. */}
      <PortfolioBrowser portfolios={portfolios} />
    </main>
  );
}
