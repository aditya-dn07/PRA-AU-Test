import { defineType } from "sanity";

export default defineType({
  name: "homeFeaturedPropertiesSection",
  title: "Home Featured Properties Section",
  type: "document",
  fields: [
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

