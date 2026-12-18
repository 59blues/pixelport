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

// ── Portfolios ──────────────────────────────────────────────
// Plain data only (strings, numbers, no icons/JSX): portfolios get passed into a
// Client Component (PortfolioBrowser), and only serializable props can cross that boundary.

export type PortfolioStatus = "published" | "private" | "draft";

export type Portfolio = {
  id: string;
  title: string;          // "Lisbon Editorial · Spring"
  status: PortfolioStatus;
  photoCount: number;     // 67
  updated: string;        // "2 days ago", "saved 5 min ago"
  views?: number;         // only published portfolios have views
  clientCount: number;    // 0 → card shows "No clients linked"
  coverUrl?: string;
};

export type PinnedPortfolio = Portfolio & {
  category: string;       // "Wedding"
  date: string;           // "Jul 14, 2026"
  publishedAgo: string;   // "2h ago"
  size: string;           // "1.4 GB"
  previewUrls: string[];  // small thumbnails next to the cover
  selected: number;
  approved: number;
  comments: number;
};

export type ActivityKind = "download" | "selection" | "upload" | "email" | "client";

export type Activity = {
  id: string;
  kind: ActivityKind;     // decides the icon + colour
  message: ReactNode;     // ReactNode so the data can contain <strong> bits
  time: string;           // "12 min ago"
};
