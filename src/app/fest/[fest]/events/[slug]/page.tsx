import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import EventDetail, { eventMetadata } from "@/components/event-detail";
import { getEvent, getFestBySlug, getLiveFest } from "@/lib/fest";
import PreviewBanner from "@/components/preview-banner";

type PageProps = { params: Promise<{ fest: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { fest: festSlug, slug } = await params;
  const fest = await getFestBySlug(festSlug);
  if (!fest) return { robots: { index: false } };
  const base = eventMetadata(fest, await getEvent(fest._id, slug), `/fest/${fest.slug}`);
  return { ...base, robots: { index: false, follow: false } };
}

export default async function FestPreviewEventPage({ params }: PageProps) {
  const { fest: festSlug, slug } = await params;
  const [fest, live] = await Promise.all([getFestBySlug(festSlug), getLiveFest()]);
  if (!fest) notFound();
  if (live?._id === fest._id) redirect(`/events/${slug}`);
  const event = await getEvent(fest._id, slug);
  if (!event) notFound();
  return (
    <>
      <PreviewBanner title={fest.title} />
      <EventDetail fest={fest} event={event} basePath={`/fest/${fest.slug}`} />
    </>
  );
}
