import { defineType } from "sanity";

export default defineType({
  name: "propertiesHeroSection",
  title: "Properties Hero Section",
  type: "document",
  fields: [
    { name: "backgroundImageApprovedForAustralia", title: "Background Image Approved for Australia", type: "boolean" },
    {
      name: "title",
      title: "Title",
      description: "The main hero title (e.g., 'Properties for Sale in Perth')",
      type: "string",
          },
    {
      name: "highlightedText",
      title: "Highlighted Text",
      description:
        "The portion of the title that should be highlighted in yellow (e.g., 'in Perth'). This text must appear in the title above.",
      type: "string",
      initialValue: "in Perth",
    },
    {
      name: "subheading",
      title: "Subheading",
      description: "Large text displayed below the main title",
      type: "text",
          },
    {
      name: "supportingLine",
      title: "Supporting Line",
      description:
        "Short supporting text with bullet points (e.g., 'Fixed pricing • Premium inclusions • Australian‑standard builds')",
      type: "string",
          },
    {
      name: "primaryCtaText",
      title: "Primary CTA Button Text",
      description: "Text for the primary call-to-action button",
      type: "string",
          },
    {
      name: "primaryCtaLink",
      title: "Primary CTA Button Link",
      description:
        "Link for the primary button (use '#properties-grid' to scroll to properties section, or a URL)",
      type: "string",
      initialValue: "#properties-grid",
    },
    {
      name: "secondaryCtaText",
      title: "Secondary CTA Button Text",
      description: "Text for the secondary call-to-action button",
      type: "string",
      initialValue: "Contact Us",
          },
    {
      name: "secondaryCtaLink",
      title: "Secondary CTA Button Link",
      description: "Link for the secondary button (e.g., '/contact-us')",
      type: "string",
      initialValue: "/contact-us",
    },
    {
      name: "backgroundImage",
      title: "Background Image",
      description: "Hero section background image",
      type: "image",
      options: {
        hotspot: true,
      },
          },
  ],
});
