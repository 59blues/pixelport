// ✅ Finished — the page only arranges components and hands them data.
// When the backend is ready, swap the mock imports for a fetch here; the components stay the same.
import WelcomeBanner from "@/components/home/WelcomeBanner";
import StatCard from "@/components/ui/StatCard";
import UpcomingShoots from "@/components/home/UpcomingShoots";
import NeedsAttention from "@/components/home/NeedsAttention";
import RecentActivity from "@/components/home/RecentActivity";
import { user, summary, stats, shoots, attention, activity } from "@/lib/mock/home";

export default function HomePage() {
  return (
    // max-w-7xl (1280px) instead of 5xl (1024px): fills the space beside the sidebar
    // on a laptop/desktop, but stops lines getting absurdly long on ultra-wide monitors.
    <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10 flex flex-col gap-6">
      <WelcomeBanner name={user.name} avatarUrl={user.avatarUrl} {...summary} />

      {/* 4 stat cards: 2 columns on phones, 4 on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      {/* Main area: work to do on the left (2/3), what's happened on the right (1/3). Stacks below lg.
          Grid items stretch to the row's height by default, so the right column is as tall as the
          left one — RecentActivity fills it (h-full on its Card) and ends level with NeedsAttention. */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <UpcomingShoots shoots={shoots} />
          <NeedsAttention items={attention} />
        </div>
        <RecentActivity activities={activity} />
      </div>
    </main>
  );
}
