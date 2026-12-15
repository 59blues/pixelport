// 🛠 YOUR TURN
import { MapPin, Clock } from "lucide-react";
import Badge from "@/components/ui/Badge";
import type { Shoot } from "@/lib/types";

type Props = {
  shoot: Shoot;
  isNext: boolean; // the first shoot gets the terracotta date chip
};

export default function ShootListItem({ shoot, isNext }: Props) {
  return (
    <li className="flex items-center gap-4 px-4 py-3">
      {/* TODO 1: date chip — a ~size-11 box, rounded-control, centred column:
            {shoot.day} big + bold, {shoot.month} tiny + uppercase.
            isNext ? "bg-accent text-white" : "bg-subtle text-ink"   ← conditional className */}
      <div>{shoot.day} {shoot.month}</div>

      <div>
        {/* TODO 2: title — font-semibold */}
        <p>{shoot.title}</p>

        {/* TODO 3: meta row, text-xs text-muted, items separated by "•":
              <MapPin size={12} /> venue  •  <Clock size={12} /> time  •  countdown badge
              The badge only shows when shoot.countdown exists:
              {shoot.countdown && <Badge tone="warning">{shoot.countdown}</Badge>} */}
        <p>{shoot.venue} · {shoot.time}</p>
      </div>

      {/* TODO 4: avatar on the far right (ml-auto). Use a bg-subtle circle if no avatarUrl. */}
    </li>
  );
}

