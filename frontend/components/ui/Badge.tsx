// ✅ Finished — the little coloured pill: "● Active", "● Expiring", "● In 7 days"...
import { ReactNode } from "react";

export type Tone = "neutral" | "success" | "warning" | "info" | "danger";

// Tailwind only generates classes it can see written out in full in your code.
// So you can't build them like `bg-${tone}-soft` — keep complete class names in a lookup.
const toneClasses: Record<Tone, { pill: string; dot: string }> = {
  neutral: { pill: "bg-subtle text-muted", dot: "bg-muted" },
  success: { pill: "bg-success-soft text-success-ink", dot: "bg-success" },
  warning: { pill: "bg-warning-soft text-warning-ink", dot: "bg-warning" },
  info: { pill: "bg-info-soft text-info-ink", dot: "bg-info" },
  danger: { pill: "bg-danger-soft text-danger-ink", dot: "bg-accent" },
};

type Props = {
  tone?: Tone;
  dot?: boolean;
  children: ReactNode;
};

export default function Badge({ tone = "neutral", dot = true, children }: Props) {
  const t = toneClasses[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${t.pill}`}>
      {dot && <span className={`size-1.5 rounded-full ${t.dot}`} />}
      {children}
    </span>
  );
}
