// 🛠 YOUR TURN — the grid/list switch. Same controlled pattern as FilterTabs:
// do FilterTabs first, then try this one without looking back at it.
import { LayoutGrid, List } from "lucide-react";

export type ViewMode = "grid" | "list";

type Props = {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
};

export default function ViewToggle({ value, onChange }: Props) {
  // TODO: two icon buttons (LayoutGrid, List) inside a bordered rounded container.
  //   - highlight the one matching `value` (bg-subtle text-ink, else text-muted)
  //   - clicking one calls onChange("grid") / onChange("list")
  //   - icon-only buttons need an aria-label ("Grid view", "List view") for screen readers
  //   Remove the two `void` lines once you use the props.
  void value;
  void onChange;

  return (
    <div className="flex rounded-control border border-border bg-surface p-1">
      <button type="button" aria-label="Grid view" className="rounded-md p-1.5">
        <LayoutGrid size={14} />
      </button>
      <button type="button" aria-label="List view" className="rounded-md p-1.5">
        <List size={14} />
      </button>
    </div>
  );
}
