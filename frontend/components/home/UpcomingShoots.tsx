// 🛠 YOUR TURN — the list wrapper. Each row is <ShootListItem />.
import { CalendarDays } from "lucide-react";
import Card from "@/components/ui/Card";
import CardHeader from "@/components/ui/CardHeader";
import ShootListItem from "./ShootListItem";
import type { Shoot } from "@/lib/types";

type Props = {
  shoots: Shoot[];
};

export default function UpcomingShoots({ shoots }: Props) {
  return (
    <Card>
      <CardHeader title="Upcoming shoots" icon={CalendarDays} action={{ label: "Open calendar", href: "/calendar" }} />

      {/* TODO: a <ul> with a divider between rows (Tailwind: divide-y divide-border).
            Map over shoots → <ShootListItem key={shoot.id} shoot={shoot} isNext={index === 0} />
            Why key={shoot.id} and not key={index}? React uses the key to track which row is which
            when the list changes; ids stay stable, indexes don't. */}
      <ul>
        {shoots.map((shoot) => (
          <ShootListItem key={shoot.id} shoot={shoot} isNext={false} />
        ))}
      </ul>
    </Card>
  );
}
