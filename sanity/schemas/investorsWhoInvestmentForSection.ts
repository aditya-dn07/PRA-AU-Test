import { defineType } from "sanity";

export default defineType({
  name: "investorsWhoInvestmentForSection",
  title: "Investors Who This Investment Is For Section",
  type: "document",
  fields: [
    {
      name: "ctaHeading",
      title: "CTA Heading",
      type: "string",
      description: "e.g. Ready to Explore Opportunities?",
      initialValue: "Ready to Explore Opportunities?",
    },
    {
      name: "ctaButtonText",
      title: "CTA Button Text",
      type: "string",
      description: "e.g. Check out our latest properties",
      initialValue: "Check out our latest properties",
    },
    {
      name: "ctaButtonLink",
      title: "CTA Button Link",
      type: "string",
      description: "Link to Properties / Projects page (e.g. /properties)",
      initialValue: "/properties",
    },
    {
      name: "sectionHeading",
      title: "Section Heading",
      type: "string",
      description: "e.g. Who This Investment Is For",
            initialValue: "Who This Investment Is For",
    },
    {
      name: "sectionIntro",
      title: "Section Intro",
      type: "text",
      rows: 2,
      description: "e.g. Our investment opportunities are well suited to:",
      initialValue: "Our investment opportunities are well suited to:",
    },
    {
      name: "items",
      title: "Audience Items",
      type: "array",
      of: [
        {
          type: "object",
          name: "audienceItem",
          fields: [
            { name: "title", type: "string", title: "Title" },
            {
              name: "description",
      type: "array",
      of: [
        {
          type: "block",
          styles: [],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [{ name: "href", type: "url", title: "URL" }],
              },
            ],
          },
        },
      ],
              title: "Description (optional)",
            },
          ],
          preview: {
            select: { title: "title" },
            prepare: ({ title }: { title?: string }) => ({
              title: title || "Item",
            }),
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(8),
    },
    {
      name: "closingText",
      title: "Closing Text",
      type: "string",
      description: "e.g. No prior development experience is required.",
      initialValue: "No prior development experience is required.",
    },
  ],
});
