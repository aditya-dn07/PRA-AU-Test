import { defineType } from "sanity";

export default defineType({
  name: "homeHowWeWorkSection",
  title: "Home How We Work (Process) Section",
  type: "document",
  fields: [
    {
      name: "sectionLabel",
      title: "Section Label",
      type: "string",
      description:
        "Small uppercase label above the heading (e.g. HOW WE WORK (PROCESS SECTION))",
      validation: (Rule) => Rule.required(),
      initialValue: "HOW WE WORK (PROCESS SECTION)",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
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
            prepare({ title }) {
              return { title: title || "Step" };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(3).max(6),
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
