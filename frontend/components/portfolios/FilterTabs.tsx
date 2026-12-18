// No "use client" needed: it's only ever rendered by PortfolioBrowser, which already is one,
// so it's part of the client bundle automatically.
import type { PortfolioStatus } from "@/lib/types";

export type Filter = "all" | PortfolioStatus;

type Props = {
  value: Filter;
  counts: Record<Filter, number>;
  onChange: (filter: Filter) => void; // a function as a prop — this is how children talk to parents
};

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "published", label: "Published" },
  { id: "private", label: "Private" },
  { id: "draft", label: "Drafts" },
];

export default function FilterTabs({ value, counts, onChange }: Props) {
  return (
    // the white pill container around the tabs
    <div className="flex gap-1 rounded-control border border-border bg-surface p-1">
      {tabs.map((tab) => {
        // TODO 1: work out whether this tab is the active one (compare tab.id with value).
        const isActive = tab.id === value;

        return (
          <button
            key={tab.id}
            type="button"
            // TODO 2: call onChange with this tab's id.
            //   Careful: onClick={onChange(tab.id)} would call it immediately during render!
            //   You need a function that calls it later: onClick={() => ...}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-medium ${isActive ? "bg-ink text-white" : "text-muted hover:text-ink"}`}
          >
            {tab.label}
            {/* TODO 4: the count chip — font-mono text-xs, rounded, px-1.
                  Different background when active (bg-white/20) vs inactive (bg-subtle). */}
            <span className={`font-mono text-xs rounded px-1 ${isActive ? "bg-white/20" : "bg-subtle"}`}>
              {counts[tab.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
