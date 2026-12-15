// ✅ Finished — the "icon + title ........ link →" row at the top of a card.
import Link from "next/link";
import { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  icon?: LucideIcon;
  action?: { label: string; href: string };
  children?: ReactNode; // extra bits after the title, e.g. a count <Badge>
};

export default function CardHeader({ title, icon: Icon, action, children }: Props) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
      {Icon && <Icon size={16} className="text-muted" />}
      <h2 className="font-semibold">{title}</h2>
      {children}
      {action && (
        <Link href={action.href} className="ml-auto text-sm font-medium text-accent hover:underline">
          {action.label} →
        </Link>
      )}
    </div>
  );
}
