// Shared data shapes. These describe *data*, not components,
// so they live here and get reused by Home, Calendar, Deliveries, etc.

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type Stat = {
  label: string;          // "Active projects"
  value: string;          // "8", "14.6k", "€8,400"
  icon: LucideIcon;
  trend?: string;         // green part after the ▲, e.g. "2" or "23%" (optional)
  caption?: string;       // muted text, e.g. "this month"
};

export type Shoot = {
  id: string;
  title: string;          // "Aiko & James — Wedding"
  day: string;            // "14"
  month: string;          // "Jun"
  venue: string;
  time: string;           // "10:00–18:00"
  countdown?: string;     // "In 7 days" — only the next shoot has one
  avatarUrl?: string;
};

export type AttentionStatus = "action" | "ready" | "expiring";

export type AttentionItem = {
  id: string;
  title: string;
  subtitle: string;
  status: AttentionStatus;
  href: string;
  thumbnailUrl?: string;
};

export type ActivityKind = "download" | "selection" | "upload" | "email" | "client";

export type Activity = {
  id: string;
  kind: ActivityKind;     // decides the icon + colour
  message: ReactNode;     // ReactNode so the data can contain <strong> bits
  time: string;           // "12 min ago"
};
