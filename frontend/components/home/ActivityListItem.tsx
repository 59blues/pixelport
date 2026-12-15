// 🛠 YOUR TURN
import { Download, Check, Upload, Mail, UserRound, type LucideIcon } from "lucide-react";
import type { Activity, ActivityKind } from "@/lib/types";

// Same idea as AttentionListItem: data says the *kind*, this lookup decides icon + colour.
// TODO 1: give each kind its circle colour. From the mockup:
//   download → "bg-success-soft text-success"
//   selection, client → "bg-accent-soft text-accent"
//   upload, email → "bg-subtle text-ink"
const kindStyle: Record<ActivityKind, { icon: LucideIcon; circle: string }> = {
  download: { icon: Download, circle: "" },
  selection: { icon: Check, circle: "" },
  upload: { icon: Upload, circle: "" },
  email: { icon: Mail, circle: "" },
  client: { icon: UserRound, circle: "" },
};

type Props = {
  activity: Activity;
  isLast: boolean;
};

export default function ActivityListItem({ activity, isLast }: Props) {
  const { icon: Icon, circle } = kindStyle[activity.kind];

  return (
    <li className="flex gap-3">
      {/* TODO 2: left column — flex flex-col items-center:
            the icon circle (size-7 rounded-full, centred icon, `circle` classes)
            and below it, unless isLast, a thin line: <div className="w-px flex-1 bg-border" /> */}
      <div>
        <Icon size={14} className={circle} />
      </div>

      {/* TODO 3: message (text-sm) + time (font-mono text-xs text-muted). pb-4 for spacing between rows.
            `message` is JSX from the data file, so it renders the <strong> bits automatically. */}
      <div>
        <p>{activity.message}</p>
        <p>{activity.time}</p>
      </div>
    </li>
  );
}

