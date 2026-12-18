"use client"; // holds state (search text, active tab) → must run in the browser

// 🛠 YOUR TURN — the main React lesson of this screen: useState, controlled inputs,
// derived data, and "lifting state up" (the toolbar changes state that the grid reads).
import { useState } from "react";
import { Search } from "lucide-react";
import FilterTabs, { type Filter } from "./FilterTabs";
import PortfolioCard from "./PortfolioCard";
import NewPortfolioCard from "./NewPortfolioCard";
import type { Portfolio } from "@/lib/types";

type Props = {
  portfolios: Portfolio[];
};

export default function PortfolioBrowser({ portfolios }: Props) {
  // ── State ─────────────────────────────────────────────
  // Only store what the *user* changes. Everything else gets calculated from it.
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  // ── Derived data ──────────────────────────────────────
  // TODO 2: the counts for the tabs: { all: 10, published: 4, private: 4, draft: 2 }.
  //   Hint: portfolios.filter((p) => p.status === "published").length
  //   Don't put these in useState — they can always be worked out from `portfolios`.
  //   Storing them too would mean two sources of truth that can drift apart.
  const counts: Record<Filter, number> = {
    all: portfolios.length,
    published: 0,
    private: 0,
    draft: 0,
  };

  portfolios.forEach((p) => counts[p.status]++);

  //   portfolios.forEach((p) => {
  //     if (p.status === "published") counts.published++;
  //     else if (p.status === "private") counts.private++;
  //     else if (p.status === "draft") counts.draft++;
  //   });

  // TODO 3: build `visible` from `portfolios`:
  //   - keep everything if filter === "all", otherwise only matching status
  //   - then keep only titles that include the search text (lowercase both sides)
  //   Plain variables, no useEffect: they recalculate on every render, which happens
  //   automatically whenever setFilter / setQuery is called.

  //filter by tab
  const byStatus =
    filter === "all"
      ? portfolios
      : portfolios.filter((p) => p.status === filter);

  //filter by search query
  const visible = byStatus.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* TODO 4: make this a *controlled* input:
              value={query}  onChange={(e) => setQuery(e.target.value)}
              React state becomes the single source of truth for what's typed.
              Style: relative wrapper, Search icon absolutely positioned on the left, pl-8 on the input. */}
        <label className="flex items-center gap-2">
          <Search size={14} className="text-muted" />
          <input className="rounded-control border border-border bg-surface px-2.5 py-1 text-sm placeholder:text-muted focus:outline-1 focus:outline-accent focus:border-accent" 
            type="search"
            placeholder="Search portfolios, clients…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        {/* FilterTabs doesn't own any state — it receives the value and a function to change it.
            That's "lifting state up": the state lives here, where both the tabs and the grid can see it. */}
        <FilterTabs value={filter} counts={counts} onChange={setFilter} />
      </div>

      {/* Results */}
      <div className="flex items-center gap-2">
        <h2 className="font-semibold">All portfolios <span className="font-mono text-xs text-muted">({visible.length})</span></h2>
        {/* TODO 6: show visible.length in font-mono text-xs text-muted */}
      </div>

      {/* TODO 7: empty state — if visible.length === 0, show a short message like
            "No portfolios match “{query}”" instead of the grid. (Early return or a ternary both work.) */}

      {visible.length === 0 ? (
        <p className="text-sm text-muted">No portfolios match “{query}”</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((portfolio) => (
            <PortfolioCard key={portfolio.id} portfolio={portfolio} />
          ))}
          <NewPortfolioCard />
        </div>
      )}

    </section>
  );
}
