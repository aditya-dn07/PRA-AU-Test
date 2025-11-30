import { defineType } from "sanity";

export default defineType({
  name: "homeFeaturedPropertiesSection",
  title: "Home Featured Properties Section",
  type: "document",
  fields: [
    {
      name: "smallTitle",
      title: "Small Title",
      type: "string",
      description: "Uppercase label shown above the main heading, e.g. “Featured Properties”.",
    },
    {
      name: "heading",
      title: "Main Heading",
      type: "string",
      description: "Primary heading for the right-hand side content.",
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      description:
        "Supporting descriptive text shown under the main heading on the right-hand side.",
    },
    {
      name: "heroImage",
      title: "Right-hand Side Image",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Featured image shown on the right-hand side (e.g. Cashel Street property).",
    },
    {
      name: "sections",
      title: "Featured Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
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
              name: "description",
              title: "Description",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    },
  ],
});

