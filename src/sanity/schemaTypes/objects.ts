import { defineField, defineType } from "sanity";
import { UserIcon } from "@sanity/icons/User";
import { HelpCircleIcon } from "@sanity/icons/HelpCircle";

export const contactPerson = defineType({
  name: "contactPerson",
  title: "Person",
  type: "object",
  icon: UserIcon,
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "phone",
      title: "Phone number",
      type: "string",
      description: "Include the country code, e.g. +91 90744 09006",
      validation: (rule) =>
        rule.required().regex(/^\+?[\d\s-]{7,20}$/, { name: "phone number" }),
    }),
  ],
  preview: { select: { title: "name", subtitle: "phone" } },
});

export const faqItem = defineType({
  name: "faqItem",
  title: "Question",
  type: "object",
  icon: HelpCircleIcon,
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "text", rows: 3, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});
