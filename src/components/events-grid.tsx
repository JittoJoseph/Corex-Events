import type { FestEvent } from "@/lib/format";
import EventCard from "./event-card";

type EventsGridProps = {
  events: FestEvent[];
  heading?: string;
  intro?: string;
  basePath: string;
};

export default function EventsGrid({ events, heading, intro, basePath }: EventsGridProps) {
  return (
    <section
      id="events"
      className="py-16 md:py-24 bg-black relative overflow-hidden"
    >
      {/* Subtle colored accent lines */}
      <div className="absolute top-16 left-1/5 w-px h-32 bg-gradient-to-b from-green-400/20 to-transparent"></div>
      <div className="absolute top-24 right-1/6 w-px h-24 bg-gradient-to-b from-orange-400/20 to-transparent"></div>
      <div className="absolute bottom-32 left-1/4 w-px h-28 bg-gradient-to-b from-yellow-400/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "Audiowide, sans-serif" }}
          >
            {heading || "EVENTS"}
          </h2>
          {intro && (
            <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg px-4">
              {intro}
            </p>
          )}
        </div>

        {events.length === 0 ? (
          <p className="text-center text-white/50">Events will be announced soon.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {events.map((event) => (
              <EventCard key={event._id} event={event} basePath={basePath} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
