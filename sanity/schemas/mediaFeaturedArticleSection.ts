import { defineType } from "sanity";

export default defineType({
  name: "mediaFeaturedArticleSection",
  title: "Media Featured Article Section",
  type: "document",
  description:
    "Prominent featured article card displayed on the left side of the Media page.",
  fields: [
    { name: "description", title: "Story Description", type: "text", rows: 3 },
    { name: "market", title: "Coverage Market", type: "string", options: { list: [
      { title: "Australia", value: "au" }, { title: "New Zealand", value: "nz" }, { title: "Company-wide", value: "company" },
    ] } },
    {
      name: "showSection",
      title: "Show Section",
      type: "boolean",
      initialValue: true,
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main heading displayed on the card",
          },
    {
      name: "image",
      title: "Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
          },
    {
      name: "link",
      title: "Link URL",
      type: "url",
      description: "External URL when the card is clicked",
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
    },
    {
      name: "ctaLabel",
      title: "Button Label",
      type: "string",
      description: "Call-to-action button text (e.g. KNOW MORE)",
      initialValue: "KNOW MORE",
    },
  ],
  preview: {
    select: {
      title: "heading",
      media: "image",
    },
    prepare({ title, media }) {
      return {
        title: title || "Featured Article",
        media,
      };
    },
  },
});
