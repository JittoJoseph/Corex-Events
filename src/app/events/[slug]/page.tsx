import { notFound } from "next/navigation";
import EventDetail, { eventMetadata } from "@/components/event-detail";
import { getEvent, getEvents, getLiveFest } from "@/lib/fest";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const fest = await getLiveFest();
  if (!fest) return [];
  const events = await getEvents(fest._id);
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const fest = await getLiveFest();
  if (!fest) return {};
  return eventMetadata(fest, await getEvent(fest._id, slug), "");
}

export default async function EventPage({ params }: PageProps) {
  const { slug } = await params;
  const fest = await getLiveFest();
  if (!fest) notFound();
  const event = await getEvent(fest._id, slug);
  if (!event) notFound();
  return <EventDetail fest={fest} event={event} basePath="" />;
}
