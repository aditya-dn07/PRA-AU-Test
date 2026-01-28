import { defineType } from "sanity";

export default defineType({
  name: "homeOffPlanConfidenceSection",
  title: "Home Off-the-Plan Confidence Section",
  type: "document",
  fields: [
    {
      name: "sectionLabel",
      title: "Section Label",
      type: "string",
      description:
        "Small uppercase label above the heading (e.g. Off-the-plan confidence)",
      validation: (Rule) => Rule.required(),
      initialValue: "Off-the-plan confidence (fear handling)",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue:
        "Buying off the plan should feel structured, not risky",
    },
    {
      name: "copy",
      title: "Body Copy",
      type: "text",
      validation: (Rule) => Rule.required(),
      initialValue:
        "Some buyers prefer not to purchase off the plan. That is completely understandable. If you are considering off-the-plan opportunities, we keep the process clear with written documentation, realistic timelines, and structured milestones. If you want maximum certainty, we will guide you towards homes that are already built or already under construction.",
    },
    {
      name: "buttonText",
      title: "Primary Button Text",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Learn about buying off the plan",
    },
    {
      name: "buttonLink",
      title: "Primary Button Link (URL)",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "/how-we-build#off-the-plan",
    },
    {
      name: "secondaryLinkText",
      title: "Secondary Link Text",
      type: "string",
      initialValue: "How we build",
    },
    {
      name: "secondaryLinkUrl",
      title: "Secondary Link URL",
      type: "string",
      initialValue: "/how-we-build",
    },
    {
      name: "image",
      title: "Right Column Image",
      type: "image",
      options: { hotspot: true },
      description: "Image shown in the right column (building / architecture)",
    },
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return {
        title: title || "Off-the-Plan Confidence Section",
        subtitle: "Fear handling / off-the-plan",
      };
    },
  },
});
