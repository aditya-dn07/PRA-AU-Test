import { defineType } from "sanity";

export default defineType({
  name: "aboutPremiumDevelopmentsSection",
  title: "About Premium Developments Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "content",
      title: "Content",
      type: "text",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "imageAlt",
      title: "Image Alt Text",
      type: "string",
    },
  ],
});


