// 🛠 YOUR TURN
import { Flag } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import Badge from "@/components/ui/Badge";
import AttentionListItem from "./AttentionListItem";
import type { AttentionItem } from "@/lib/types";

type Props = {
  items: AttentionItem[];
};

export default function NeedsAttention({ items }: Props) {
  return (
    <Card>
      <CardHeader title="Needs your attention" icon={Flag} action={{ label: "View all", href: "#" }}>
        {/* The count is derived from the data — never hard-code "3". */}
        <Badge tone="warning">{items.length}</Badge>
      </CardHeader>

      {/* TODO: same pattern as UpcomingShoots — <ul> with divide-y, map to <AttentionListItem /> */}
      <ul>
        {items.map((item) => (
          <AttentionListItem key={item.id} item={item} />
        ))}
      </ul>
    </Card>
  );
}
