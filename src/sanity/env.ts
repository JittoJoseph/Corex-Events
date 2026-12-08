// Public values: safe to commit. The dataset is public (read-only for anonymous users).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "2pcmos5i";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

// Cache tag shared by every Sanity query. The /api/revalidate webhook expires it.
export const SANITY_TAG = "sanity";
