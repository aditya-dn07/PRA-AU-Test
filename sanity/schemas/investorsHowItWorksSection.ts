import { defineType } from "sanity";

export default defineType({
  name: "investorsHowItWorksSection",
  title: "Investors How It Works Section",
  type: "document",
  fields: [
    {
      name: "sectionLabel",
      title: "Section Label",
      type: "string",
      description:
        "Small uppercase label above the heading (e.g. HOW IT WORKS)",
      validation: (Rule) => Rule.required(),
      initialValue: "HOW IT WORKS",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "How It Works",
    },
    {
      name: "steps",
      title: "Steps",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Step Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "description",
              title: "Description",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: { title: "title" },
            prepare({ title }: { title?: string }) {
              return { title: title || "Step" };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(5).max(6),
    },
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }: { title?: string }) {
      return {
        title: title || "How It Works Section",
        subtitle: "5-step investor process",
      };
    },
  },
});
