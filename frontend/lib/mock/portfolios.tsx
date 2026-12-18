// Fake data for the Portfolios screen until the backend is wired up.
// Later this gets replaced by a fetch in app/portfolios/page.tsx — the components won't change.

import { Image as ImageIcon, Eye, Mail, Upload } from "lucide-react";
import type { Stat, Portfolio, PinnedPortfolio } from "@/lib/types";

export const profileHandle = "@mara.shoots";

export const stats: Stat[] = [
  { label: "Total photos", value: "9,247", icon: ImageIcon, trend: "142", caption: "this week" },
  { label: "Profile views (30d)", value: "14.6k", icon: Eye, trend: "23%", caption: "vs last period" },
  { label: "Inquiries", value: "28", icon: Mail, trend: "6", caption: "new this week" },
  { label: "Storage used", value: "62.4 / 200 GB", icon: Upload, caption: "31% of plan" },
];

export const pinned: PinnedPortfolio = {
  id: "p0",
  title: "Aiko & James · Tomar Estate",
  status: "published",
  photoCount: 142,
  updated: "2h ago",
  views: 218,
  clientCount: 2,
  category: "Wedding",
  date: "Jul 14, 2026",
  publishedAgo: "2h ago",
  size: "1.4 GB",
  previewUrls: [],
  selected: 47,
  approved: 12,
  comments: 3,
};

export const portfolios: Portfolio[] = [
  { id: "p1", title: "Lisbon Editorial · Spring", status: "published", photoCount: 67, updated: "2 days ago", views: 1400, clientCount: 1 },
  { id: "p2", title: "Field Notes · Issue 04", status: "published", photoCount: 28, updated: "1 week ago", views: 8200, clientCount: 1 },
  { id: "p3", title: "The Khalsa Family", status: "private", photoCount: 89, updated: "3 weeks ago", clientCount: 2 },
  { id: "p4", title: "Studio Reel '26", status: "private", photoCount: 24, updated: "2 months ago", clientCount: 0 },
  { id: "p5", title: "Travel Diary — Morocco", status: "draft", photoCount: 41, updated: "saved 5 min ago", clientCount: 0 },
  { id: "p6", title: "Lerato · Portrait Series", status: "private", photoCount: 18, updated: "1 month ago", clientCount: 1 },
  { id: "p7", title: "Form Studio · Product", status: "published", photoCount: 156, updated: "5 days ago", views: 612, clientCount: 1 },
  { id: "p8", title: "Tasca · Restaurant Menu", status: "published", photoCount: 52, updated: "2 weeks ago", views: 284, clientCount: 1 },
  { id: "p9", title: "Lisbon Streets · Ongoing", status: "draft", photoCount: 213, updated: "yesterday", clientCount: 0 },
  { id: "p10", title: "Noor & Hamza · Newborn", status: "private", photoCount: 73, updated: "4 days ago", clientCount: 2 },
];
