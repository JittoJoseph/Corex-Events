import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Which fest is live",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "liveFest",
      title: "Fest shown on the website",
      description:
        "The fest the public sees at bvmtechfest.com. Pick another fest and click Publish to switch. Tip: you can also use “Make this the live fest” on any fest.",
      type: "reference",
      to: [{ type: "fest" }],
      options: { disableNew: true },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "liveFest.title" },
    prepare: ({ title }) => ({ title: "Which fest is live", subtitle: title ? `Live: ${title}` : "No fest selected" }),
  },
});
