import { defineType } from "sanity";

export default defineType({
  name: "homeHowWeWorkSection",
  title: "Home How We Work Section",
  type: "document",
  fields: [
    {
      name: "sectionLabel",
      title: "Section Label",
      type: "string",
      description:
        "Small uppercase label above the heading (e.g. HOW WE WORK)",
            initialValue: "HOW WE WORK",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
            initialValue: "Simple 3‑Step Buying Process",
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
            prepare({ title }) {
              return { title: title || "Step" };
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(3).max(6),
    },
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return {
        title: title || "How We Work Section",
        subtitle: "3-step buying process",
      };
    },
  },
});
