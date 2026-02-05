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
          },
    {
      name: "content",
      title: "Content",
      type: "text",
          },
    {
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
      },
          },
    {
      name: "imageAlt",
      title: "Image Alt Text",
      type: "string",
    },
  ],
});


