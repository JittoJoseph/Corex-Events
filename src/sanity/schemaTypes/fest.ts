import { defineArrayMember, defineField, defineType } from "sanity";
import { CalendarIcon } from "@sanity/icons/Calendar";

export const fest = defineType({
  name: "fest",
  title: "Fest",
  type: "document",
  icon: CalendarIcon,
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "homepage", title: "Homepage text" },
    { name: "musicNight", title: "Music night" },
    { name: "contact", title: "Contacts & FAQ" },
    { name: "seo", title: "Sharing / Google" },
  ],
  fields: [
    // ---------- Basics ----------
    defineField({
      name: "title",
      title: "Fest name",
      description: 'Shown big on the homepage, e.g. "COREX 2026".',
      type: "string",
      group: "basics",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL name",
      description:
        'Used for the preview link, e.g. "corex-2026" → bvmtechfest.com/fest/corex-2026. Click Generate.',
      type: "slug",
      group: "basics",
      options: { source: "title", maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortName",
      title: "Short name",
      description: 'Small logo text on event pages, e.g. "COREX26".',
      type: "string",
      group: "basics",
    }),
    defineField({
      name: "collegeName",
      title: "College name",
      type: "string",
      group: "basics",
      initialValue: "BVM Holy Cross College",
    }),
    defineField({
      name: "dateLabel",
      title: "Dates (as shown on the homepage)",
      description: 'e.g. "JANUARY 7 & 8"',
      type: "string",
      group: "basics",
    }),
    defineField({
      name: "countdownTo",
      title: "Countdown target",
      description: "The homepage countdown counts down to this date and time.",
      type: "datetime",
      group: "basics",
    }),

    // ---------- Homepage text ----------
    defineField({
      name: "heroTagline",
      title: "Tagline under the fest name",
      description: 'e.g. "The Ultimate Tech Fest". After the fest, change it to a thank-you message.',
      type: "string",
      group: "homepage",
    }),
    defineField({
      name: "eventsHeading",
      title: "Events section heading",
      type: "string",
      group: "homepage",
      initialValue: "COMPETITION ARENA",
    }),
    defineField({
      name: "eventsIntro",
      title: "Events section intro",
      type: "text",
      rows: 2,
      group: "homepage",
    }),
    defineField({
      name: "experienceHeading",
      title: "Experience Zone heading",
      description: 'Events with category "Experience Zone" are also shown in this section.',
      type: "string",
      group: "homepage",
      initialValue: "EXPERIENCE ZONE",
    }),
    defineField({
      name: "experienceIntro",
      title: "Experience Zone intro",
      type: "string",
      group: "homepage",
    }),

    // ---------- Music night ----------
    defineField({
      name: "musicNight",
      title: "Music night / grand finale",
      type: "object",
      group: "musicNight",
      options: { collapsible: false },
      fields: [
        defineField({
          name: "show",
          title: "Show this section on the website",
          type: "boolean",
          initialValue: true,
        }),
        defineField({ name: "badge", title: "Small label", description: 'e.g. "GRAND FINALE • DAY 2 EVENING"', type: "string" }),
        defineField({ name: "title", title: "Title", description: 'e.g. "MUSIC NIGHT"', type: "string" }),
        defineField({ name: "subtitle", title: "Subtitle", description: 'e.g. "FEATURING CHARMINAR"', type: "string" }),
        defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
        defineField({ name: "time", title: "Time", description: 'e.g. "5:00 PM Onwards"', type: "string" }),
        defineField({ name: "venue", title: "Venue", type: "string" }),
        defineField({
          name: "highlights",
          title: "Highlights",
          description: 'Short items like "DJ Beats". Drag to reorder.',
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({
          name: "backgroundImage",
          title: "Background image",
          type: "image",
          options: { hotspot: true },
        }),
      ],
    }),

    // ---------- Contacts & FAQ ----------
    defineField({
      name: "contacts",
      title: "Student coordinators (footer)",
      description: "Shown under GET IN TOUCH at the bottom of the homepage. Drag to reorder.",
      type: "array",
      group: "contact",
      of: [defineArrayMember({ type: "contactPerson" })],
    }),
    defineField({
      name: "faqs",
      title: "FAQ (shown on every event page)",
      description: "Drag to reorder.",
      type: "array",
      group: "contact",
      of: [defineArrayMember({ type: "faqItem" })],
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram link",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "footerText",
      title: "Footer copyright text",
      description: 'e.g. "© 2026 COREX - BEACON Association"',
      type: "string",
      group: "contact",
    }),

    // ---------- SEO ----------
    defineField({
      name: "seoDescription",
      title: "Description for Google and link previews",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "shareImage",
      title: "Link preview image",
      description: "Shown when the website link is shared on WhatsApp, Instagram etc. Best size 1200×630.",
      type: "image",
      group: "seo",
    }),
  ],
  orderings: [{ title: "Newest first", name: "createdDesc", by: [{ field: "_createdAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", subtitle: "dateLabel" },
  },
});
