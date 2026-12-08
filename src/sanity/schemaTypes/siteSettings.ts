import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Website settings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "liveFest",
      title: "Fest shown on the website",
      description:
        "Pick which fest the public sees at the main website. Change this when the new fest is ready, then click Publish. Other fests stay saved and untouched.",
      type: "reference",
      to: [{ type: "fest" }],
      options: { disableNew: true },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "liveFest.title" },
    prepare: ({ title }) => ({ title: "Website settings", subtitle: title ? `Live: ${title}` : "No fest selected" }),
  },
});
