// 🛠 YOUR TURN — one card in the grid. Practice: lookup tables, conditional rendering, formatting.
import { Eye } from "lucide-react";
import Card from "@/components/ui/Card";
import type { Portfolio, PortfolioStatus } from "@/lib/types";
import Badge, { type Tone } from "@/components/ui/Badge";

type Props = {
  portfolio: Portfolio;
};

const statusBadge: Record<PortfolioStatus, { tone: Tone; label: string }> = {
  published: { tone: "success", label: "Published" },
  private: { tone: "neutral", label: "Private" },
  draft: { tone: "warning", label: "Draft" },
};

function formatViews(n: number): string {
  if (n >= 1000) {
    return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return n.toString();
}

export default function PortfolioCard({ portfolio }: Props) {
  const { title, status, photoCount, updated, views, clientCount } = portfolio;

  return (
    <Card className="overflow-hidden">
      <div className="p-3">
        <Badge tone={statusBadge[status].tone}>
          {statusBadge[status].label}
        </Badge>
      </div>

      <div className="px-4 pb-4">
        <h3 className="font-semibold">{title}</h3>

        <p className="text-sm">
          <span className="text-ink">{photoCount}</span>
          <span className="text-muted"> photos · {updated}</span>
        </p>

        {/* Footer row with a border-t above it */}
        <div className="mt-3 flex items-center border-t border-border pt-3 text-sm">
          {status === "private" || status === "draft" ? (
            <span className="italic text-muted">No clients linked</span>
          ) : null}

          {clientCount > 0 && views !== undefined ? (
            <span className="ml-auto">
              <Eye size={14} className="inline" /> {formatViews(views)} views
            </span>
          ) : null}
        </div>
        
      </div>
    </Card>
  );
}
