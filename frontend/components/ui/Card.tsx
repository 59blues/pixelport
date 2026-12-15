// ✅ Finished — a building block used on every screen.
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

// No padding here on purpose: cards like "Upcoming shoots" have a header with a
// divider that runs edge to edge, so each card decides its own padding.
export default function Card({ children, className = "" }: Props) {
  return (
    <div className={`bg-surface border border-border rounded-card shadow-sm ${className}`}>
      {children}
    </div>
  );
}
