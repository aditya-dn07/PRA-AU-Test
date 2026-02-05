import { defineType } from "sanity";

export default defineType({
  name: "propertiesFinalCTASection",
  title: "Properties Final CTA Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
            initialValue: "Ready to Find the Right Property in Perth?",
    },
    {
      name: "content",
      title: "Content",
      type: "text",
            initialValue:
        "Tell us what you're looking for and our team will guide you through available and upcoming properties in Belmont and surrounding suburbs.",
    },
    {
      name: "primaryCtaText",
      title: "Primary CTA Text",
      type: "string",
            initialValue: "👉 View Available Properties",
    },
    {
      name: "primaryCtaLink",
      title: "Primary CTA Link",
      type: "string",
      description:
        "URL or route for the primary button (e.g., '/properties', '#properties-grid')",
            initialValue: "#properties-grid",
    },
    {
      name: "secondaryCtaText",
      title: "Secondary CTA Text",
      type: "string",
            initialValue: "👉 Contact PRA Developments",
    },
    {
      name: "secondaryCtaLink",
      title: "Secondary CTA Link",
      type: "string",
      description: "URL or route for the secondary button (e.g., '/contact-us')",
            initialValue: "/contact-us",
    },
  ],
  preview: {
    select: {
      title: "heading",
    },
  },
});
