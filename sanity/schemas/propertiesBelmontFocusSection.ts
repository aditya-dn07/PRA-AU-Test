import { defineType } from "sanity";

export default defineType({
  name: "propertiesBelmontFocusSection",
  title: "Properties Belmont Focus Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main heading for the Belmont focus section",
      validation: (Rule) => Rule.required(),
      initialValue: "Properties in Belmont, Perth",
    },
    {
      name: "content",
      title: "Content",
      type: "text",
      description: "Main content paragraph about Belmont",
      validation: (Rule) => Rule.required(),
      rows: 4,
    },
    {
      name: "bulletPoints",
      title: "Bullet Points",
      type: "array",
      description: "List of bullet points highlighting Belmont's benefits",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(1),
      initialValue: [
        "Proximity to Perth CBD",
        "Strong rental demand",
        "Infrastructure and lifestyle growth",
        "Suitable for owner‑occupiers and investors",
      ],
    },
    {
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
      description: "Text for the call-to-action button",
      validation: (Rule) => Rule.required(),
      initialValue: "Explore Belmont Properties",
    },
    {
      name: "ctaLink",
      title: "CTA Button Link",
      type: "string",
      description: "URL or route for the CTA button (e.g., '/properties?suburb=Belmont')",
      validation: (Rule) => Rule.required(),
      initialValue: "/properties?suburb=Belmont",
    },
    {
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      description: "Background image for the Belmont focus section",
      options: {
        hotspot: true,
      },
    },
  ],
});
