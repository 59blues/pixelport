"use client"; // usePathname reads the URL in the browser, so this must be a Client Component

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type Props = {
  href: string;
  // A rendered element like <House size={16} />, not the House component itself.
  // This is a Client Component and Sidebar is a Server Component: props crossing that
  // boundary are sent to the browser, and functions (components) can't be sent — JSX can.
  icon: ReactNode;
  label: string;
};

export default function NavLink({ href, icon, label }: Props) {
  const pathname = usePathname();
  // Active on the page itself and anything under it (/clients/123 still highlights Clients)
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      title={label}
      aria-current={isActive ? "page" : undefined}
      className={`flex items-center gap-3 rounded-control px-3 py-2 text-sm font-medium transition-colors ${
        isActive ? "bg-subtle text-ink" : "text-muted hover:bg-subtle hover:text-ink"
      }`}
    >
      <span className="shrink-0">{icon}</span>
      {/* Labels hide on narrow screens, leaving an icon-only rail */}
      <span className="hidden md:inline">{label}</span>
    </Link>
  );
}
