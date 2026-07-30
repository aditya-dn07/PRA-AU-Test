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
            initialValue: "HOW IT WORKS",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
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
                          },
            {
              name: "description",
      title: "Description",
              type: "array",
      of: [
        {
          type: "block",
          styles: [],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [{ name: "href", type: "url", title: "URL" }],
              },
            ],
          },
        },
      ],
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
      validation: (Rule) => Rule.min(5).max(6),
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
