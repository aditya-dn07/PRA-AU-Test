import { defineType } from "sanity";

export default defineType({
  name: "contactUsMapSection",
  title: "Contact Us Map Section",
  type: "document",
  fields: [
    {
      name: "mapEmbedUrl",
      title: "Google Maps Embed URL",
      type: "url",
      description: "The full Google Maps embed URL (iframe src)",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "mapTitle",
      title: "Map Title",
      type: "string",
      description: "Title attribute for the map iframe (for accessibility)",
      initialValue: "PRA Developments Location - Christchurch, New Zealand",
    },
    {
      name: "mapHeight",
      title: "Map Height",
      type: "number",
      description: "Height of the map in pixels",
      initialValue: 650,
      validation: (Rule) => Rule.required().min(300).max(1000),
    },
  ],
});

