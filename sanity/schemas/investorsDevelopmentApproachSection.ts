import { defineType } from "sanity";

export default defineType({
  name: "investorsDevelopmentApproachSection",
  title: "Investors Development Approach Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "e.g. Our Development Approach",
      validation: (Rule) => Rule.required(),
      initialValue: "Our Development Approach",
    },
    {
      name: "introParagraph",
      title: "Intro Paragraph",
      type: "text",
      rows: 3,
      description:
        "e.g. We believe successful property investment is built on strong fundamentals—not speculation.",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "approachIncludesLabel",
      title: "Approach Includes Label",
      type: "string",
      description: "e.g. Our approach includes:",
      initialValue: "Our approach includes:",
    },
    {
      name: "items",
      title: "Approach Items (bullet list)",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Bullet points: Data-led site selection, Conservative feasibility, etc.",
      initialValue: [
        "Data-led site selection in growth-focused locations",
        "Conservative feasibility and cost planning",
        "Practical, market-driven design",
        "Strong focus on build quality and compliance",
        "Disciplined project timelines",
      ],
    },
    {
      name: "closingParagraph",
      title: "Closing Paragraph",
      type: "text",
      rows: 2,
      description:
        "e.g. This ensures each project is positioned for performance and durability.",
      initialValue:
        "This ensures each project is positioned for performance and durability.",
    },
    {
      name: "image",
      title: "Right Column Image",
      type: "image",
      options: { hotspot: true },
      description: "Image for the right column (e.g. modern building / development)",
    },
  ],
});
