// ✅ Finished — primary (terracotta) and secondary (white, outlined) buttons.
import { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  variant?: "primary" | "secondary";
  icon?: LucideIcon;
  children: ReactNode;
};

const variants = {
  primary: "bg-accent text-white shadow-sm hover:opacity-90",
  secondary: "bg-surface text-ink border border-border hover:bg-subtle",
};

export default function Button({ variant = "secondary", icon: Icon, children }: Props) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1.5 rounded-control px-3 py-1.5 text-sm font-semibold transition ${variants[variant]}`}
    >
      {Icon && <Icon size={14} />}
      {children}
    </button>
  );
}
