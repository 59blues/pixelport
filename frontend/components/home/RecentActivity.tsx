// 🛠 YOUR TURN
import { Activity as ActivityIcon } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import ActivityListItem from "./ActivityListItem";
import type { Activity } from "@/lib/types";

type Props = {
  activities: Activity[];
};

export default function RecentActivity({ activities }: Props) {
  return (
    // h-full: stretch to the height of the grid row so the card's bottom lines up with NeedsAttention
    <Card className="h-full">
      <CardHeader title="Recent activity" icon={ActivityIcon} />

      {/* TODO: a <ul> with padding. No dividers here — the timeline line between icons replaces them.
            Pass isLast so the last row doesn't draw a line below its icon. */}
      <ul>
        {activities.map((activity, index) => (
          <ActivityListItem key={activity.id} activity={activity} isLast={index === activities.length - 1} />
        ))}
      </ul>
    </Card>
  );
}
