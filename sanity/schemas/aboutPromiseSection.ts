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
          },
    {
      name: "content",
      title: "Content Text",
      type: "array",
      of: [{ type: "block" }],
      description: "Main paragraph content",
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
