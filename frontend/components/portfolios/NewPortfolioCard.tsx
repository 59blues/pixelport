// ✅ Finished — the dashed "+ New portfolio" tile at the end of the grid.
import { Plus } from "lucide-react";

export default function NewPortfolioCard() {
  return (
    <button
      type="button"
      className="flex min-h-64 flex-col items-center justify-center gap-2 rounded-card border border-dashed border-border bg-page text-center transition hover:bg-subtle"
    >
      <span className="mb-2 flex size-10 items-center justify-center rounded-full border border-border bg-surface text-accent">
        <Plus size={18} />
      </span>
      <span className="font-semibold text-ink">New portfolio</span>
      <span className="text-sm text-muted">Start blank or from a project</span>
    </button>
  );
}
