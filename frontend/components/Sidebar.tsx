import Link from "next/link";
import { House, LayoutGrid, UsersRound, Send, CalendarDays, Bell } from "lucide-react";
import NavLink from "./NavLink";

const links = [
  { href: "/home", icon: <House size={16} />, label: "Home" },
  { href: "/portfolios", icon: <LayoutGrid size={16} />, label: "Portfolios" },
  { href: "/clients", icon: <UsersRound size={16} />, label: "Clients" },
  { href: "/deliveries", icon: <Send size={16} />, label: "Deliveries" },
  { href: "/calendar", icon: <CalendarDays size={16} />, label: "Calendar" },
];

export default function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-16 shrink-0 flex-col border-r border-border bg-surface px-2 py-4 md:w-56 md:px-3">
      {/* Logo */}
      <Link href="/home" className="mb-6 flex items-center gap-2 px-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-control bg-accent">
          <span className="size-3 rounded-full border-2 border-white" />
        </span>
        <span className="hidden font-semibold md:inline">pixel·port</span>
      </Link>

      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink key={link.href} {...link} />
        ))}
      </nav>

      {/* Bottom: sync status, notifications, profile */}
      <div className="mt-auto flex flex-col gap-3 border-t border-border px-1 pt-4 md:flex-row md:items-center md:px-2">
        <span className="hidden items-center gap-1.5 rounded-full bg-subtle px-2 py-0.5 text-xs text-muted md:inline-flex">
          <span className="size-1.5 rounded-full bg-success" />
          Synced
        </span>
        <button type="button" aria-label="Notifications" className="relative mx-auto text-muted hover:text-ink md:ml-auto md:mr-0">
          <Bell size={16} />
          <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-accent" />
        </button>
        <span className="mx-auto size-7 shrink-0 rounded-full bg-subtle md:mx-0" aria-label="Profile" />
      </div>
    </aside>
  );
}
