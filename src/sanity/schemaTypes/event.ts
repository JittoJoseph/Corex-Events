import { defineArrayMember, defineField, defineType, type SlugIsUniqueValidator } from "sanity";
import { RocketIcon } from "@sanity/icons/Rocket";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import { apiVersion } from "../env";

export const EVENT_CATEGORIES = [
  "Esports",
  "Technical",
  "Physical Sports",
  "Experience Zone",
  "Workshop",
] as const;

// The same URL name may be reused every year (e.g. "valorant"), but must be unique inside one fest.
const isUniqueInFest: SlugIsUniqueValidator = async (slug, context) => {
  const { document, getClient } = context;
  const id = document?._id.replace(/^drafts\./, "");
  const fest = (document?.fest as { _ref?: string } | undefined)?._ref;
  if (!id || !fest) return true;
  const query = `!defined(*[_type == "event" && slug.current == $slug && fest._ref == $fest && !(_id in [$id, $draft])][0]._id)`;
  return getClient({ apiVersion }).fetch<boolean>(query, { slug, fest, id, draft: `drafts.${id}` });
};

export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  icon: RocketIcon,
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "schedule", title: "Date, time & venue" },
    { name: "registration", title: "Fee & registration" },
    { name: "people", title: "Coordinators" },
  ],
  fields: [
    defineField({
      name: "fest",
      title: "Fest",
      description: "Which fest this event belongs to. Filled in automatically.",
      type: "reference",
      to: [{ type: "fest" }],
      group: "main",
      options: { disableNew: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Event name",
      type: "string",
      group: "main",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL name",
      description: "The event page address, e.g. valorant → bvmtechfest.com/events/valorant. Click Generate.",
      type: "slug",
      group: "main",
      options: { source: "name", maxLength: 64, isUnique: isUniqueInFest },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "main",
      options: { list: [...EVENT_CATEGORIES], layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      description: "Landscape image works best (3:2). Drag the hotspot to choose what must stay visible.",
      type: "image",
      group: "main",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short description",
      description: "One line shown on the event card.",
      type: "string",
      group: "main",
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: "description",
      title: "Full description, rules & requirements",
      description: "Shown on the event page. Use bold text for headings and bullet lists for rules.",
      type: "array",
      group: "main",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [
            { title: "Bullets", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "hidden",
      title: "Hide this event from the website",
      description: "Turn on to hide the event without deleting it.",
      type: "boolean",
      group: "main",
      initialValue: false,
    }),

    // ---------- Schedule ----------
    defineField({
      name: "dates",
      title: "Date(s)",
      description: "Add one date per day the event runs.",
      type: "array",
      group: "schedule",
      of: [defineArrayMember({ type: "date", options: { dateFormat: "DD MMM YYYY" } })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "startTime",
      title: "Start time",
      description: 'Like "10:00 AM" or "02:30 PM". Leave empty for all-day / walk-in events.',
      type: "string",
      group: "schedule",
      validation: (rule) =>
        rule.regex(/^(0?[1-9]|1[0-2]):[0-5]\d (AM|PM)$/, { name: "time like 10:00 AM" }),
    }),
    defineField({
      name: "duration",
      title: "Duration",
      description: 'e.g. "1 HOUR", "HALF DAY", "FULL DAY"',
      type: "string",
      group: "schedule",
    }),
    defineField({
      name: "venue",
      title: "Venue",
      type: "string",
      group: "schedule",
      validation: (rule) => rule.required(),
    }),

    // ---------- Registration ----------
    defineField({
      name: "requiresRegistration",
      title: "Needs registration on MakeMyPass",
      description: "Turn off for walk-in events (button shows “No Registration Required”).",
      type: "boolean",
      group: "registration",
      initialValue: true,
    }),
    defineField({
      name: "makemypassUrl",
      title: "MakeMyPass registration link",
      type: "url",
      group: "registration",
      hidden: ({ document }) => document?.requiresRegistration === false,
      validation: (rule) =>
        rule.custom((value, { document }) =>
          document?.requiresRegistration !== false && !value
            ? "Add the MakeMyPass link (or turn off “Needs registration”)"
            : true,
        ),
    }),
    defineField({
      name: "fee",
      title: "Fee (₹)",
      description: "Numbers only. Enter 0 for free.",
      type: "number",
      group: "registration",
      validation: (rule) => rule.required().min(0).integer(),
    }),
    defineField({
      name: "participation",
      title: "Solo or team",
      description: "For team events the fee is shown “per team”.",
      type: "string",
      group: "registration",
      options: {
        list: [
          { title: "Solo", value: "SOLO" },
          { title: "Team", value: "TEAM" },
          { title: "Solo or team", value: "SOLO/TEAM" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "bvmAllowed",
      title: "BVM students can register",
      description: "Turn off to show a warning to BVM students before they register.",
      type: "boolean",
      group: "registration",
      initialValue: true,
      hidden: ({ document }) => document?.requiresRegistration === false,
    }),
    defineField({
      name: "prizes",
      title: "Prize money (₹)",
      description: "Numbers only. Leave empty if there is no prize.",
      type: "object",
      group: "registration",
      options: { columns: 3 },
      fields: [
        defineField({ name: "first", title: "1st", type: "number", validation: (r) => r.min(0) }),
        defineField({ name: "second", title: "2nd", type: "number", validation: (r) => r.min(0) }),
        defineField({ name: "third", title: "3rd", type: "number", validation: (r) => r.min(0) }),
      ],
    }),

    // ---------- People ----------
    defineField({
      name: "coordinators",
      title: "Student coordinators",
      description: "Drag to reorder.",
      type: "array",
      group: "people",
      of: [defineArrayMember({ type: "contactPerson" })],
    }),
    defineField({
      name: "staffCoordinator",
      title: "Staff coordinator",
      description: "Only shown on the organisers' summary page.",
      type: "string",
      group: "people",
    }),

    orderRankField({ type: "event", hidden: true }),
  ],
  orderings: [orderRankOrdering],
  preview: {
    select: { title: "name", category: "category", hidden: "hidden", dates: "dates", time: "startTime", fee: "fee", media: "image" },
    prepare: ({ title, category, hidden, dates, time, fee, media }) => {
      const day = (iso: string) =>
        new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      const when = Array.isArray(dates) && dates.length ? dates.map(day).join(" & ") : "No date";
      return {
        title: hidden ? `${title} (hidden)` : title,
        subtitle: [category, [when, time].filter(Boolean).join(" "), fee ? `₹${fee}` : "Free"].filter(Boolean).join(" · "),
        media,
      };
    },
  },
});
