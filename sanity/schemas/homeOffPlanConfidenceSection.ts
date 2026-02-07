import { defineType } from "sanity";

export default defineType({
  name: "homeOffPlanConfidenceSection",
  title: "Off-the-Plan Confidence (Home & Developer Pages)",
  type: "document",
  description:
    "Used on homepage and as image fallback for all developer pages (e.g. belmont-homes-developers). Edit the image here to change it across developer pages.",
  fields: [
    {
      name: "sectionLabel",
      title: "Section Label",
      type: "string",
      description:
        "Small uppercase label above the heading (e.g. Off-the-plan confidence)",
            initialValue: "Off-the-plan confidence",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
            initialValue:
        "Buying off the plan should feel structured, not risky",
    },
    {
      name: "copy",
      title: "Body Copy",
      type: "text",
            initialValue:
        "Some buyers prefer not to purchase off the plan. That is completely understandable. If you are considering off-the-plan opportunities, we keep the process clear with written documentation, realistic timelines, and structured milestones. If you want maximum certainty, we will guide you towards homes that are already built or already under construction.",
    },
    {
      name: "buttonText",
      title: "Primary Button Text",
      type: "string",
            initialValue: "Learn about buying off the plan",
    },
    {
      name: "buttonLink",
      title: "Primary Button Link (URL)",
      type: "string",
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
      title: "Section Image",
      type: "image",
      options: { hotspot: true },
      description:
        "Image for Off-the-Plan Confidence section. Used on homepage and as fallback on all developer pages (belmont-homes-developers, perth-townhouse-developers, etc.).",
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
