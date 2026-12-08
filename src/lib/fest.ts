import { sanityFetch } from "@/sanity/lib/client";
import {
  ALL_FEST_SLUGS_QUERY,
  EVENT_QUERY,
  EVENTS_QUERY,
  FEST_BY_SLUG_QUERY,
  LIVE_FEST_QUERY,
} from "@/sanity/lib/queries";

import type { Fest, FestEvent } from "./format";

export * from "./format";

/** The fest currently selected in Studio → Website settings. */
export const getLiveFest = () => sanityFetch<Fest | null>(LIVE_FEST_QUERY);

export const getFestBySlug = (slug: string) => sanityFetch<Fest | null>(FEST_BY_SLUG_QUERY, { slug });

export const getAllFestSlugs = () => sanityFetch<string[]>(ALL_FEST_SLUGS_QUERY);

export const getEvents = (festId: string) => sanityFetch<FestEvent[]>(EVENTS_QUERY, { festId });

export const getEvent = (festId: string, slug: string) =>
  sanityFetch<FestEvent | null>(EVENT_QUERY, { festId, slug });

