import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ExperienceZone from "@/components/experience-zone";
import EventsGrid from "@/components/events-grid";
import GrandFinale from "@/components/grand-finale";
import Footer from "@/components/footer";
import { eventHref, SITE_URL, type Fest, type FestEvent } from "@/lib/format";
import { imageUrl } from "@/sanity/lib/image";

type FestHomeProps = {
  fest: Fest;
  events: FestEvent[];
  /** "" for the live fest, "/fest/<slug>" for previews of other fests. */
  basePath: string;
};

export default function FestHome({ fest, events, basePath }: FestHomeProps) {
  const showMusicNight = Boolean(fest.musicNight?.show);

  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: fest.collegeName || "BVM Holy Cross College",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: fest.instagramUrl ? [fest.instagramUrl] : [],
  };

  const eventListStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${fest.title} Events`,
    description: `List of events for ${fest.title} Tech Fest`,
    numberOfItems: events.length,
    itemListElement: events.map((event, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Event",
        name: event.name,
        description: event.shortDescription,
        url: `${SITE_URL}${eventHref(basePath, event.slug)}`,
        image: imageUrl(event.image, 1200) ?? undefined,
        startDate: event.dates[0],
        location: { "@type": "Place", name: event.venue },
        offers: { "@type": "Offer", price: String(event.fee), priceCurrency: "INR" },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventListStructuredData) }}
      />
      <main className="antialiased bg-black text-white overflow-x-hidden font-sans">
        <Navbar homeHref={basePath || "/"} showMusicNight={showMusicNight} />
        <Hero fest={fest} showMusicNight={showMusicNight} />
        <EventsGrid events={events} heading={fest.eventsHeading} intro={fest.eventsIntro} basePath={basePath} />
        {showMusicNight && fest.musicNight && <GrandFinale musicNight={fest.musicNight} />}
        <ExperienceZone
          events={events}
          heading={fest.experienceHeading}
          intro={fest.experienceIntro}
          basePath={basePath}
        />
        <Footer fest={fest} />
      </main>
    </>
  );
}
