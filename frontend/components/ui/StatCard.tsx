// 🛠 YOUR TURN — used on all 5 screens, so it lives in ui/.
import Card from "./Card";
import type { Stat } from "@/lib/types";

type Props = {
  stat: Stat;
};

export default function StatCard({ stat }: Props) {
  const { label, value, icon: Icon, trend, caption } = stat;

  return (
    <Card className="p-4">
      {/* TODO 1: top row — label on the left, icon tile on the right.
            label: font-mono, text-xs, uppercase, tracking-widest, text-muted
            icon tile: small square, rounded-md, bg-accent-soft, <Icon size={14} className="text-accent" />  */}
      <p>{label}</p>

      {/* TODO 2: the big value — text-2xl or text-3xl, font-semibold */}
      <p>{value}</p>

      {/* TODO 3: bottom line — only render the ▲ trend part if `trend` exists.
            "▲ {trend}" in text-success, then {caption} in text-muted.
            Hint: {trend && <span>...</span>}  */}
      <p>{caption}</p>
    </Card>
  );
}
