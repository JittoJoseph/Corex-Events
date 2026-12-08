import Link from "next/link";
import Image from "next/image";
import { displayFee, eventHref, type FestEvent } from "@/lib/format";
import { imageUrl } from "@/sanity/lib/image";

interface EventCardProps {
  event: FestEvent;
  basePath: string;
}

export default function EventCard({ event, basePath }: EventCardProps) {
  const thumbSrc = imageUrl(event.image, 200, 1);
  const coverSrc = imageUrl(event.image, 800, 3 / 2);
  const formatDate = (dateString: string): string => {
    const date = new Date(`${dateString}T00:00:00`);
    if (Number.isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("en-IN", {
      month: "short",
      day: "numeric",
    }).format(date);
  };

  const formatDates = (dates: string[]): string => {
    if (dates.length === 1) {
      return formatDate(dates[0]);
    }
    const formatted = dates.map((d) => formatDate(d));
    return formatted.join(" & ");
  };

  const formattedDates = formatDates(event.dates);
  const buttonText =
    event.requiresRegistration !== false ? "Register" : "Experience";

  const displayPrice = displayFee(event);
  return (
    <Link
      href={eventHref(basePath, event.slug)}
      className="group relative overflow-hidden rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300 hover:shadow-lg hover:shadow-white/[0.05] md:hover:-translate-y-1 block focus:outline-none focus:ring-2 focus:ring-white/20"
    >
      {/* Colored accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500/50 via-blue-500/50 to-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      {/* Mobile Layout: Horizontal */}
      <div className="block md:hidden">
        <div className="flex">
          <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-l-xl">
            {thumbSrc && (
            <Image
              src={thumbSrc}
              fill
              sizes="96px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              alt={event.name}
            />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
          </div>
          <div className="flex-1 p-4 flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-base font-semibold text-white group-hover:text-white/80 transition-colors line-clamp-2 leading-tight flex-1 mr-2">
                {event.name}
              </h3>
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-white/90 bg-black/50 backdrop-blur-sm rounded-full border border-white/20 flex-shrink-0">
                {event.category}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60 mb-2">
              <span>{formattedDates}</span>
              {event.participation && (
                <>
                  <span>•</span>
                  <span>{event.participation}</span>
                </>
              )}
              {event.requiresRegistration === false && event.duration && (
                <>
                  <span>•</span>
                  <span>{event.duration}</span>
                </>
              )}
            </div>
            <p className="text-white/70 text-sm line-clamp-2 leading-relaxed mb-4 flex-1">
              {event.shortDescription}
            </p>
          </div>
        </div>
        <div
          className={`p-4 flex items-center ${
            event.requiresRegistration !== false
              ? "justify-between"
              : "justify-end"
          } border-t border-white/[0.05] min-h-[80px]`}
        >
          {event.requiresRegistration !== false && (
            <div className="flex flex-col">
              <span className="text-base font-semibold text-white">
                {displayPrice}
              </span>
              <span className="text-xs text-white/50 uppercase tracking-wide">
                Entry Fee
              </span>
            </div>
          )}
          <div className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white hover:text-black rounded-lg border border-white/20 hover:border-white transition-all duration-200 min-h-[44px]">
            {buttonText}
          </div>
        </div>
      </div>

      {/* Desktop Layout: Vertical */}
      <div className="hidden md:block">
        <div className="relative aspect-[3/2] overflow-hidden rounded-t-xl">
          {coverSrc && (
          <Image
            src={coverSrc}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            alt={event.name}
          />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-white/90 bg-black/50 backdrop-blur-sm rounded-full border border-white/20">
              {event.category}
            </span>
          </div>
        </div>

        <div className="p-5 lg:p-6 flex flex-col h-full">
          <h3 className="text-xl font-semibold text-white group-hover:text-white/80 transition-colors line-clamp-2 mb-2 leading-tight">
            {event.name}
          </h3>

          <div className="flex flex-col gap-1.5 text-sm text-white/60 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 bg-white/40 rounded-full"></div>
              <span>{formattedDates}</span>
            </div>
            {event.participation && (
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-white/40 rounded-full"></div>
                <span>{event.participation}</span>
              </div>
            )}
            {event.requiresRegistration === false && event.duration && (
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-white/40 rounded-full"></div>
                <span>{event.duration}</span>
              </div>
            )}
          </div>

          <p className="text-white/70 text-sm line-clamp-3 mb-4 leading-relaxed flex-1">
            {event.shortDescription}
          </p>

          <div
            className={`flex items-center ${
              event.requiresRegistration !== false
                ? "justify-between"
                : "justify-end"
            } pt-4 border-t border-white/[0.05] mt-auto`}
          >
            {event.requiresRegistration !== false && (
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-white">
                  {displayPrice}
                </span>
                <span className="text-xs text-white/50 uppercase tracking-wide">
                  Entry Fee
                </span>
              </div>
            )}
            <div className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white hover:text-black rounded-lg border border-white/20 hover:border-white transition-all duration-200 min-h-[44px]">
              {buttonText}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
