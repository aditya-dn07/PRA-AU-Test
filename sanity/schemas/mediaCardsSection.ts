import { defineType } from "sanity";

export default defineType({
  name: "mediaCardsSection",
  title: "Media Cards Section",
  type: "document",
  fields: [
    {
      name: "mediaItems",
      title: "Media Items",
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
              name: "link",
              title: "Link",
              type: "url",
              description: "External link to the media item",
              validation: (Rule) => Rule.required().uri({ scheme: ["http", "https"] }),
            },
            {
              name: "description",
              title: "Description",
              type: "text",
              description: "Optional description for the media item",
            },
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "description",
              media: "image",
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
  ],
});

