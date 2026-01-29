import { defineType } from "sanity";

export default defineType({
  name: "aboutPromiseSection",
  title: "About Promise Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Section Heading",
      type: "string",
      description: "Main title (e.g. 'Our Promise')",
      initialValue: "Our Promise",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "content",
      title: "Content Text",
      type: "text",
      description: "Main paragraph content",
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
