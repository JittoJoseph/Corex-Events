import { defineQuery } from "next-sanity";

const FEST_FIELDS = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  shortName,
  collegeName,
  dateLabel,
  countdownTo,
  heroTagline,
  eventsHeading,
  eventsIntro,
  experienceHeading,
  experienceIntro,
  musicNight,
  contacts[]{name, phone},
  faqs[]{question, answer},
  instagramUrl,
  footerText,
  seoDescription,
  shareImage
`;

const EVENT_FIELDS = /* groq */ `
  _id,
  name,
  "slug": slug.current,
  category,
  image,
  shortDescription,
  description,
  "dates": coalesce(dates, []),
  startTime,
  duration,
  venue,
  "requiresRegistration": requiresRegistration != false,
  makemypassUrl,
  "fee": coalesce(fee, 0),
  participation,
  "bvmAllowed": bvmAllowed != false,
  prizes,
  "coordinators": coalesce(coordinators[]{name, phone}, []),
  staffCoordinator
`;

export const LIVE_FEST_QUERY = defineQuery(`*[_id == "siteSettings"][0].liveFest->{${FEST_FIELDS}}`);

export const FEST_BY_SLUG_QUERY = defineQuery(`*[_type == "fest" && slug.current == $slug][0]{${FEST_FIELDS}}`);

export const ALL_FEST_SLUGS_QUERY = defineQuery(`*[_type == "fest" && defined(slug.current)].slug.current`);

export const EVENTS_QUERY = defineQuery(
  `*[_type == "event" && fest._ref == $festId && hidden != true && defined(slug.current)] | order(orderRank asc){${EVENT_FIELDS}}`,
);

export const EVENT_QUERY = defineQuery(
  `*[_type == "event" && fest._ref == $festId && slug.current == $slug && hidden != true][0]{${EVENT_FIELDS}}`,
);
