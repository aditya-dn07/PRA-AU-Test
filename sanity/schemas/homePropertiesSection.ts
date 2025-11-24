import { defineType } from "sanity";

export default defineType({
  name: "homePropertiesSection",
  title: "Home Properties Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
    },
    {
      name: "showProperties",
      title: "Show Properties",
      type: "boolean",
      description: "Display properties from the properties list",
      initialValue: true,
    },
  ],
});

