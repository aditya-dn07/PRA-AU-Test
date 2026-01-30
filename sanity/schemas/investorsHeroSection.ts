import { defineType } from "sanity";

export default defineType({
  name: "investorsHeroSection",
  title: "Investors Hero Section",
  type: "document",
  fields: [
    {
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "Small uppercase text above the heading (e.g. A BOLD VISION)",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main hero heading",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "body",
      title: "Body Text",
      type: "text",
      rows: 6,
      description: "Paragraph(s) below the heading",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "ctaText",
      title: "Primary CTA Text",
      type: "string",
      description: "e.g. Let's get started",
      initialValue: "Let's get started",
    },
    {
      name: "ctaLink",
      title: "Primary CTA Link",
      type: "url",
      description: "URL for the primary button",
    },
    {
      name: "secondaryCtaText",
      title: "Secondary CTA Text (Optional)",
      type: "string",
      description: "e.g. Download our Investors Guide",
    },
    {
      name: "secondaryCtaLink",
      title: "Secondary CTA Link (Optional)",
      type: "url",
      description: "URL for the secondary link/button",
      hidden: ({ parent }) => !parent?.secondaryCtaText,
    },
  ],
});
