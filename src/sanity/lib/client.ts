import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, SANITY_TAG } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next.js caches the results itself (see sanityFetch), so always ask the live API.
  useCdn: false,
  perspective: "published",
});

/** Seconds before cached Sanity data is refreshed even if the webhook never fires. */
const FALLBACK_REVALIDATE_SECONDS = 600;

/**
 * Cached Sanity query. Pages built from it are static (ISR) and get refreshed
 * instantly when Sanity calls /api/revalidate after a publish.
 */
export function sanityFetch<T>(query: string, params: Record<string, unknown> = {}) {
  return client.fetch<T>(query, params, {
    next: { revalidate: FALLBACK_REVALIDATE_SECONDS, tags: [SANITY_TAG] },
  });
}
