import Link from "next/link";
import Image from "next/image";
import { eventHref, type FestEvent } from "@/lib/format";
import { imageUrl } from "@/sanity/lib/image";

type ExperienceZoneProps = {
  events: FestEvent[];
  heading?: string;
  intro?: string;
  basePath: string;
};

function ExperienceTile({ event, basePath, size }: { event: FestEvent; basePath: string; size: "mobile" | "desktop" }) {
  const src = imageUrl(event.image, 600, 4 / 3);
  return (
    <Link href={eventHref(basePath, event.slug)} className="group block">
      <div
        className={`relative aspect-[4/3] ${
          size === "mobile" ? "w-40 sm:w-44 md:w-52 lg:w-60" : "w-44"
        } overflow-hidden rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 hover:shadow-lg hover:shadow-white/[0.05] hover:-translate-y-1`}
      >
        {src && (
          <Image
            src={src}
            fill
            sizes="240px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            alt={event.name}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className={`absolute bottom-0 left-0 right-0 ${size === "mobile" ? "p-4 md:p-5" : "p-4"}`}>
          <h3
            className={`${
              size === "mobile" ? "text-base sm:text-lg md:text-xl" : "text-lg"
            } font-semibold text-white group-hover:text-white/90 transition-colors leading-tight text-center`}
          >
            {event.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}

/** Shows every event whose category is "Experience Zone". */
export default function ExperienceZone({ events, heading, intro, basePath }: ExperienceZoneProps) {
  const experienceEvents = events.filter((event) => event.category === "Experience Zone");
  if (experienceEvents.length === 0) return null;

  // Mobile/tablet: rows of two.
  const rows: FestEvent[][] = [];
  for (let i = 0; i < experienceEvents.length; i += 2) rows.push(experienceEvents.slice(i, i + 2));

  return (
    <section
      id="experience-zone"
      className="py-8 md:py-16 bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "Audiowide, sans-serif" }}
          >
            {heading || "EXPERIENCE ZONE"}
          </h2>
          {intro && (
            <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg px-4">
              {intro}
            </p>
          )}
        </div>

        <div className="flex flex-col items-center gap-3 md:gap-4 lg:hidden">
          {rows.map((row, i) => (
            <div key={i} className="flex gap-3 md:gap-4 justify-center">
              {row.map((event) => (
                <ExperienceTile key={event._id} event={event} basePath={basePath} size="mobile" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="hidden lg:flex gap-4 justify-center flex-wrap">
        {experienceEvents.map((event) => (
          <ExperienceTile key={event._id} event={event} basePath={basePath} size="desktop" />
        ))}
      </div>
    </section>
  );
}
