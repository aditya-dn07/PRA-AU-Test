import { defineType } from "sanity";

export default defineType({
  name: "homeStandardInclusionsSection",
  title: "Home Standard Inclusions (Value) Section",
  type: "document",
  fields: [
    {
      name: "sectionLabel",
      title: "Section Label",
      type: "string",
      description:
        "Small uppercase label above the heading (e.g. STANDARD INCLUSIONS (VALUE SECTION))",
      validation: (Rule) => Rule.required(),
      initialValue: "STANDARD INCLUSIONS (VALUE SECTION)",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "What's Included in Every Home",
    },
    {
      name: "bullets",
      title: "Bullet Points",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Download Full Inclusions List",
    },
    {
      name: "ctaLink",
      title: "CTA Button Link (URL)",
      type: "string",
      validation: (Rule) => Rule.required(),
      description: "e.g. /inclusions-list or full URL to PDF",
      initialValue: "/inclusions-list",
    },
    {
      name: "rightSideImages",
      title: "Right Side Images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      description:
        "Images shown on the right (e.g. kitchen, bathroom, living). Leave empty to use site defaults.",
      validation: (Rule) => Rule.max(6),
    },
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return {
        title: title || "Standard Inclusions Section",
        subtitle: "What's included in every home",
      };
    },
  },
});
