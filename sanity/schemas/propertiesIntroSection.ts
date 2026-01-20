import { defineType } from "sanity";

export default defineType({
  name: "propertiesIntroSection",
  title: "Properties Intro Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      description: "The main heading (e.g., 'Find the Right Property for Your Needs')",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "content",
      title: "Content",
      description: "The intro content paragraphs",
      type: "array",
      of: [{ type: "block" }],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "image",
      title: "Image",
      description: "Image displayed on the right side of the section",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "imageAlt",
      title: "Image Alt Text",
      description: "Alt text for the image",
      type: "string",
    },
  ],
});
