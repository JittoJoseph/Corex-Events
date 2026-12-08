import type { Metadata } from "next";
import EventSummary from "@/components/organizers/event-summary";
import NoFest from "@/components/no-fest";
import { getEvents, getLiveFest } from "@/lib/fest";

export const metadata: Metadata = { title: "Event Summary | Organisers" };

export default async function EventSummaryPage() {
  const fest = await getLiveFest();
  if (!fest) return <NoFest />;
  return <EventSummary events={await getEvents(fest._id)} />;
}
