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
      description: "Small uppercase label above the heading (e.g. First-home buyer and investor pathways)",
      validation: (Rule) => Rule.required(),
      initialValue: "First-home buyer and investor pathways",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Choose the path that fits you",
    },
    {
      name: "governmentSupportHeading",
      title: "Government Support Block – Heading",
      type: "string",
      initialValue: "Government Support for First Home Buyers in Perth",
    },
    {
      name: "governmentSupportIntro",
      title: "Government Support Block – Intro Text",
      type: "text",
      initialValue:
        "The Western Australian Government offers various incentives to help first-time buyers enter the market:",
    },
    {
      name: "governmentSupportItems",
      title: "Government Support Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "points",
              title: "Bullet Points",
              type: "array",
              of: [{ type: "string" }],
            },
          ],
          preview: {
            select: { title: "title" },
            prepare({ title }) {
              return { title: title || "Government support item" };
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(8),
    },
    {
      name: "tiles",
      title: "Pathway Tiles",
      type: "array",
      description: "Two tiles: First-home buyers and Investors",
      validation: (Rule) => Rule.min(2).max(2),
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Tile Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "copy",
              title: "Copy",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "buttonText",
              title: "Button Text",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "href",
              title: "Button Link (URL)",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: { title: "title" },
            prepare({ title }) {
              return { title: title || "Tile" };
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
        subtitle: "First-home buyer and investor pathways",
      };
    },
  },
});
