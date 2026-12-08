import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import FestHome from "@/components/fest-home";
import PreviewBanner from "@/components/preview-banner";
import { getEvents, getFestBySlug, getLiveFest } from "@/lib/fest";

/**
 * Preview / archive of ANY fest at /fest/<url-name>, e.g. /fest/corex-2027.
 * Lets the team check next year's fest before making it live, and keeps old fests viewable.
 * Not indexed by Google. The live fest redirects to the homepage.
 */
type PageProps = { params: Promise<{ fest: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const fest = await getFestBySlug((await params).fest);
  return {
    title: fest ? `${fest.title} (preview)` : "Fest not found",
    robots: { index: false, follow: false },
  };
}

export default async function FestPreviewPage({ params }: PageProps) {
  const { fest: slug } = await params;
  const [fest, live] = await Promise.all([getFestBySlug(slug), getLiveFest()]);
  if (!fest) notFound();
  if (live?._id === fest._id) redirect("/");
  const events = await getEvents(fest._id);
  return (
    <>
      <PreviewBanner title={fest.title} />
      <FestHome fest={fest} events={events} basePath={`/fest/${fest.slug}`} />
    </>
  );
}
