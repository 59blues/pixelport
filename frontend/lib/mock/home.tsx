// Fake data for the Home screen until the backend is wired up.
// Later this gets replaced by a fetch in app/home/page.tsx — the components won't change.

import { FolderOpen, Eye, Mail, DollarSign } from "lucide-react";
import type { Stat, Shoot, AttentionItem, Activity } from "@/lib/types";

export const user = { name: "Darren", avatarUrl: undefined as string | undefined };

export const summary = { shootsThisWeek: 1, photosToReview: 47, galleriesExpiring: 1 };

export const stats: Stat[] = [
  { label: "Active projects", value: "8", icon: FolderOpen, trend: "2", caption: "this month" },
  { label: "Profile views (30d)", value: "14.6k", icon: Eye, trend: "23%", caption: "vs last period" },
  { label: "Open inquiries", value: "6", icon: Mail, trend: "3", caption: "new this week" },
  { label: "Revenue (MTD)", value: "€8,400", icon: DollarSign, trend: "18%", caption: "vs May" },
];

export const shoots: Shoot[] = [
  { id: "s1", title: "Aiko & James — Wedding", day: "14", month: "Jun", venue: "Tomar Estate", time: "10:00–18:00", countdown: "In 7 days" },
  { id: "s2", title: "Lerato — Portrait session", day: "18", month: "Jun", venue: "Studio", time: "14:00–16:00" },
  { id: "s3", title: "Form Studio — Product day", day: "23", month: "Jun", venue: "Form HQ", time: "09:00–13:00" },
  { id: "s4", title: "Tasca — Menu reshoot", day: "02", month: "Jul", venue: "Tasca Lda.", time: "11:00–15:00" },
];

export const attention: AttentionItem[] = [
  { id: "a1", title: "47 photos awaiting your review", subtitle: "Aiko & James · client selected favourites", status: "action", href: "/portfolios" },
  { id: "a2", title: "Form Studio approved 12 shots", subtitle: "Ready to deliver finals", status: "ready", href: "/deliveries" },
  { id: "a3", title: "Lerato gallery expires in 2 days", subtitle: "Renew link or send finals", status: "expiring", href: "/deliveries" },
];

export const activity: Activity[] = [
  { id: "r1", kind: "download", message: <><strong>Field Notes Mag</strong> downloaded the Issue 04 ZIP (28 photos)</>, time: "12 min ago" },
  { id: "r2", kind: "selection", message: <><strong>Aiko Tanaka</strong> selected 47 favourites in their wedding gallery</>, time: "1 hour ago" },
  { id: "r3", kind: "upload", message: <>You uploaded <strong>142 RAW files</strong> to &quot;Aiko &amp; James · Tomar Estate&quot;</>, time: "3 hours ago" },
  { id: "r4", kind: "email", message: <>Delivery email opened by <strong>Form Studio</strong></>, time: "Yesterday" },
  { id: "r5", kind: "client", message: <>New client <strong>Noor &amp; Hamza</strong> accepted their invite</>, time: "2 days ago" },
];
