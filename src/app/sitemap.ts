import type { MetadataRoute } from "next";
import { getEvents, getLiveFest, SITE_URL } from "@/lib/fest";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/organizers/event-summary`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const fest = await getLiveFest();
  if (fest) {
    for (const event of await getEvents(fest._id)) {
      entries.push({ url: `${SITE_URL}/events/${event.slug}`, changeFrequency: "weekly", priority: 0.9 });
    }
  }
  return entries;
}
