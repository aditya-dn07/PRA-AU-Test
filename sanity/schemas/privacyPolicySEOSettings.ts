import { defineType } from "sanity";

export default defineType({
  name: "privacyPolicySEOSettings",
  title: "Privacy Policy Page SEO Settings",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "description",
      title: "Meta Description",
      type: "text",
      validation: (Rule) => Rule.required().max(160),
    },
    {
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "ogImage",
      title: "Open Graph Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
  ],
});

