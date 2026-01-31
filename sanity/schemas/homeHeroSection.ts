import { defineType } from "sanity";

export default defineType({
  name: "homeHeroSection",
  title: "Home Hero Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "subheadline",
      title: "Subheadline",
      description: "Large text displayed below the main title",
      type: "text",
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
    },
    {
      name: "image",
      title: "Hero Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
    },
    {
      name: "ctaLink",
      title: "CTA Button Link",
      type: "string",
    },
    {
      name: "youtubeVideoUrl",
      title: "YouTube Video URL",
      description: "Full YouTube embed URL for the CTA button background",
      type: "string",
    },
    {
      name: "supportBadges",
      title: "Support Badges",
      description:
        "Badges shown below the hero (e.g. Australian‑Standard Warranty, Transparent Fixed Pricing, Proven Track Record). Leave empty to hide.",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    },
  ],
});

