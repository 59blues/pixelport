// 🛠 YOUR TURN
import Link from "next/link";
import Badge, { type Tone } from "@/components/ui/Badge";
import type { AttentionItem, AttentionStatus } from "@/lib/types";

// The data says *what* the status is; this component decides how it *looks*.
// TODO 1: fill in the right tone + label for each status
//   action → warning "Action needed",  ready → success "Ready",  expiring → danger "Expiring"
const statusStyle: Record<AttentionStatus, { tone: Tone; label: string }> = {
  action: { tone: "neutral", label: "TODO" },
  ready: { tone: "neutral", label: "TODO" },
  expiring: { tone: "neutral", label: "TODO" },
};

type Props = {
  item: AttentionItem;
};

export default function AttentionListItem({ item }: Props) {
  const status = statusStyle[item.status];

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      {/* TODO 2: square thumbnail (size-10 rounded-control). bg-subtle placeholder if no thumbnailUrl. */}

      {/* TODO 3: title (text-sm font-semibold) + subtitle (text-xs text-muted). min-w-0 lets long text wrap. */}
      <div>
        <p>{item.title}</p>
        <p>{item.subtitle}</p>
      </div>

      {/* TODO 4: badge + "Open" button pushed right (ml-auto). The Open button is a <Link> styled like a secondary button. */}
      <Badge tone={status.tone}>{status.label}</Badge>
      <Link href={item.href}>Open</Link>
    </li>
  );
}
