import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { PortableText, type PortableTextComponents } from "next-sanity";
import FAQAccordion from "@/components/faq-accordion";
import EventInfoCard from "@/components/event-info-card";
import { eventHref, SITE_URL, type Fest, type FestEvent } from "@/lib/format";
import { imageUrl } from "@/sanity/lib/image";

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
      <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/60">
        {title}
      </h2>
      <div className="mt-4 text-white/75 leading-relaxed">{children}</div>
    </section>
  );
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-4 first:mt-0">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc list-inside mt-2 space-y-1">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal list-inside mt-2 space-y-1">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-white/90">{children}</strong>,
  },
};

export function eventMetadata(fest: Fest, event: FestEvent | null, basePath: string): Metadata {
  if (!event) {
    return {
      title: `Event Not Found | ${fest.title}`,
      description: "The requested event could not be found.",
    };
  }
  const title = `${event.name} | ${fest.title}`;
  const image = imageUrl(event.image, 1200, 1200 / 630);
  return {
    title,
    description: event.shortDescription,
    alternates: { canonical: eventHref(basePath, event.slug) },
    openGraph: {
      title,
      description: event.shortDescription,
      type: "website",
      images: image ? [{ url: image, width: 1200, height: 630, alt: event.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: event.shortDescription,
      images: image ? [image] : undefined,
    },
  };
}

type EventDetailProps = { fest: Fest; event: FestEvent; basePath: string };

export default function EventDetail({ fest, event, basePath }: EventDetailProps) {
  const cover = imageUrl(event.image, 1200, 16 / 10);

  // Generate structured data for the event
  const eventStructuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.shortDescription,
    image: imageUrl(event.image, 1200) ?? undefined,
    startDate: event.dates[0], // Assuming first date
    endDate: event.dates[event.dates.length - 1], // Assuming last date
    location: {
      "@type": "Place",
      name: event.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: fest.collegeName || "BVM Holy Cross College",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: fest.collegeName || "BVM Holy Cross College",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      price: String(event.fee),
      priceCurrency: "INR",
      url: event.makemypassUrl || `${SITE_URL}${eventHref(basePath, event.slug)}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventStructuredData),
        }}
      />
      <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
        <main className="px-4 sm:px-6 pt-8 sm:pt-12 pb-20">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center justify-between mb-8">
              <Link
                href={`${basePath || "/"}#events`}
                className="inline-flex items-center text-white/60 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Events
              </Link>
              <Link
                href={basePath || "/"}
                className="flex items-center font-tech text-lg font-bold tracking-wide text-white hover:text-white/80 transition-opacity"
              >
                {fest.shortName || fest.title}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
              {/* Main */}
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/90 bg-white/10 rounded-full border border-white/10">
                    {event.category}
                  </span>
                  {event.participation && (
                    <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/60 border border-white/10 rounded-full">
                      {event.participation}
                    </span>
                  )}
                </div>

                <h1
                  className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.05]"
                  style={{ fontFamily: "Audiowide, sans-serif" }}
                >
                  {event.name}
                </h1>

                {/* Mobile media */}
                <div className="mt-8 lg:hidden">
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
                    {cover && <Image
                      src={cover}
                      sizes="(min-width: 1024px) 360px, 100vw"
                      alt={event.name}
                      fill
                      className="object-cover"
                      priority
                    />}
                  </div>
                </div>

                {/* Mobile: key details card should be above description/content */}
                <div className="mt-6 lg:hidden">
                  <EventInfoCard event={event} variant="mobile" />
                </div>

                <p className="mt-6 text-base sm:text-lg text-white/65 leading-relaxed max-w-2xl">
                  {event.shortDescription}
                </p>

                <div className="mt-10 space-y-6">
                  {event.description && event.description.length > 0 && (
                  <DetailSection title="Description">
                    <PortableText value={event.description} components={portableTextComponents} />
                  </DetailSection>
                  )}

                  {event.coordinators && event.coordinators.length > 0 && (
                    <DetailSection title="Event Coordinators">
                      <div className="space-y-2">
                        {event.coordinators.map((coord, i) => (
                          <div key={i} className="flex justify-between">
                            <span>{coord.name}</span>
                            <a
                              href={`tel:${coord.phone.replace(/\s+/g, "")}`}
                              className="text-white/80 hover:text-white"
                            >
                              {coord.phone}
                            </a>
                          </div>
                        ))}
                      </div>
                    </DetailSection>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <aside className="lg:pt-2">
                <div className="lg:sticky lg:top-24 space-y-6">
                  <div className="hidden lg:block relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
                    {cover && <Image
                      src={cover}
                      sizes="(min-width: 1024px) 360px, 100vw"
                      alt={event.name}
                      fill
                      className="object-cover"
                      priority
                    />}
                  </div>

                  <div className="hidden lg:block">
                    <EventInfoCard event={event} variant="desktop" />
                  </div>
                </div>
              </aside>
            </div>

            <div className="mt-16 max-w-3xl mx-auto">
              <FAQAccordion faqs={fest.faqs ?? []} />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
