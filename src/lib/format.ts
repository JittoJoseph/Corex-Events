import type { PortableTextBlock } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";

export const SITE_URL = "https://www.bvmtechfest.com";

export type Person = { name: string; phone: string };

export type Fest = {
  _id: string;
  title: string;
  slug: string;
  shortName?: string;
  collegeName?: string;
  dateLabel?: string;
  countdownTo?: string;
  heroTagline?: string;
  eventsHeading?: string;
  eventsIntro?: string;
  experienceHeading?: string;
  experienceIntro?: string;
  musicNight?: {
    show?: boolean;
    badge?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    time?: string;
    venue?: string;
    highlights?: string[];
    backgroundImage?: SanityImageSource;
  };
  contacts?: Person[];
  faqs?: { question: string; answer: string }[];
  instagramUrl?: string;
  footerText?: string;
  seoDescription?: string;
  shareImage?: SanityImageSource;
};

export type EventCategory = "Esports" | "Technical" | "Physical Sports" | "Experience Zone" | "Workshop";

export type FestEvent = {
  _id: string;
  name: string;
  slug: string;
  category: EventCategory;
  image?: SanityImageSource;
  shortDescription: string;
  description?: PortableTextBlock[];
  dates: string[];
  startTime?: string;
  duration?: string;
  venue: string;
  requiresRegistration: boolean;
  makemypassUrl?: string;
  fee: number;
  participation?: "SOLO" | "TEAM" | "SOLO/TEAM" | null;
  bvmAllowed: boolean;
  prizes?: { first?: number; second?: number; third?: number } | null;
  coordinators: Person[];
  staffCoordinator?: string;
};

// ---------- Formatting helpers (safe for client components) ----------

export const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

/** "Free", "₹500" or "₹500/Team". */
export function displayFee(event: Pick<FestEvent, "fee" | "participation">) {
  if (!event.fee) return "Free";
  return event.participation === "TEAM" ? `${formatRupees(event.fee)}/Team` : formatRupees(event.fee);
}

export function prizeTotal(event: Pick<FestEvent, "prizes">) {
  const p = event.prizes;
  return (p?.first ?? 0) + (p?.second ?? 0) + (p?.third ?? 0);
}

export const hasPrizes = (event: Pick<FestEvent, "prizes">) => prizeTotal(event) > 0;

export const totalPrizePool = (events: FestEvent[]) => events.reduce((sum, e) => sum + prizeTotal(e), 0);

/** Link to an event page. Non-live fests live under /fest/<slug>. */
export const eventHref = (basePath: string, slug: string) => `${basePath}/events/${slug}`;
