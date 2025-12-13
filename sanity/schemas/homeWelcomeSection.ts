import { defineType } from "sanity";

export default defineType({
  name: "homeWelcomeSection",
  title: "Home Welcome Section",
  type: "document",
  fields: [
    {
      name: "smallTitle",
      title: "Small Title",
      type: "string",
    },
    {
      name: "heading",
      title: "Main Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "paragraphs",
      title: "Paragraphs",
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
          },
        },
      ],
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
      name: "images",
      title: "Images",
      type: "array",
      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
      validation: (Rule) => Rule.max(2),
    },
  ],
});
