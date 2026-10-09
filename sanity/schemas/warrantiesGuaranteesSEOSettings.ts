import { defineType } from "sanity";

export default defineType({
  name: "warrantiesGuaranteesSEOSettings",
  title: "Warranties & Guarantees Page SEO Settings",
  type: "document",
  fields: [
    {
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
          },
    {
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      validation: (Rule) => Rule.max(160),
    },
    {
      name: "canonicalUrl",
      title: "Canonical URL",
      type: "url",
    },
    {
      name: "ogTitle",
      title: "Open Graph Title",
      type: "string",
    },
    {
      name: "ogDescription",
      title: "Open Graph Description",
      type: "text",
    },
    {
      name: "ogImage",
      title: "Open Graph Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "ogImageAltText",
      title: "Alt Text",
      description: "Alt text for Open Graph Image",
      type: "string",
    },
    {
      name: "twitterCardType",
      title: "Twitter Card Type",
      type: "string",
      options: {
        list: [
          { title: "Summary Large Image", value: "summary_large_image" },
          { title: "Summary", value: "summary" },
          { title: "App", value: "app" },
          { title: "Player", value: "player" },
        ],
      },
    },
    {
      name: "twitterSite",
      title: "Twitter Site",
      type: "string",
      description: "Twitter/X handle including the @ (for example, @PRADevelopments)",
    },
    {
      name: "twitterCreator",
      title: "Twitter Creator",
      type: "string",
    },
    {
      name: "robotsIndex",
      title: "Robots Meta - Index",
      type: "string",
      options: {
        list: [
          { title: "Index", value: "index" },
          { title: "No Index", value: "noindex" },
        ],
      },
    },
    {
      name: "robotsFollow",
      title: "Robots Meta - Follow",
      type: "string",
      options: {
        list: [
          { title: "Follow", value: "follow" },
          { title: "No Follow", value: "nofollow" },
        ],
      },
    },
    {
      name: "structuredData",
      title: "Structured Data (Schema) Script",
      type: "text",
      rows: 15,
    },
  ],
});
