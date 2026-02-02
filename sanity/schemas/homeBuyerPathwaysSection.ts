import { defineType } from "sanity";

export default defineType({
  name: "homeBuyerPathwaysSection",
  title: "Home Buyer Pathways Section",
  type: "document",
  fields: [
    {
      name: "sectionLabel",
      title: "Section Label",
      type: "string",
      description:
        "Small uppercase label above the heading (e.g. Buying pathways)",
      initialValue: "Buying pathways",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Buying Pathways for Different Buyers",
    },
    {
      name: "buyerTypes",
      title: "Buyer Types",
      type: "array",
      description: "First-Home Buyers and Property Investors cards",
      validation: (Rule) => Rule.min(2).max(2),
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
              validation: (Rule) => Rule.required(),
              description: "e.g. First-Home Buyers or Property Investors",
            },
            {
              name: "points",
              title: "Bullet Points",
              type: "array",
              of: [{ type: "string" }],
              validation: (Rule) => Rule.required().min(1),
            },
          ],
          preview: {
            select: { title: "title" },
            prepare({ title }) {
              return { title: title || "Buyer type" };
            },
          },
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "heading",
    },
    prepare({ title }) {
      return {
        title: title || "Buyer Pathways Section",
        subtitle: "First-Home Buyers & Property Investors",
      };
    },
  },
});
