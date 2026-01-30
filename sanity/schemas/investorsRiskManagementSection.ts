import { defineType } from "sanity";

export default defineType({
  name: "investorsRiskManagementSection",
  title: "Investors Risk Management & Transparency Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "e.g. Risk Management & Transparency",
      validation: (Rule) => Rule.required(),
      initialValue: "Risk Management & Transparency",
    },
    {
      name: "introParagraph",
      title: "Intro Paragraph",
      type: "text",
      rows: 2,
      description:
        "e.g. Managing risk is a critical part of successful property development.",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "focusLabel",
      title: "Focus Label",
      type: "string",
      description: "e.g. At PRA Developments, we focus on:",
      initialValue: "At PRA Developments, we focus on:",
    },
    {
      name: "items",
      title: "Focus Items (bullet list)",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Bullet points: Clear project milestones, Regular build updates, etc.",
      initialValue: [
        "Clear project milestones and timelines",
        "Regular build updates and communication",
        "Thorough due diligence before construction",
        "Experienced consultants and contractors",
        "Transparent processes from contract to settlement",
      ],
    },
    {
      name: "closingParagraph",
      title: "Closing Paragraph",
      type: "text",
      rows: 2,
      description:
        "e.g. Our goal is to remove uncertainty and give investors confidence throughout the build.",
      initialValue:
        "Our goal is to remove uncertainty and give investors confidence throughout the build.",
    },
  ],
});
