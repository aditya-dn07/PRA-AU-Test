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
            { name: "market", title: "Coverage Market", type: "string", options: { list: [
              { title: "Australia", value: "au" }, { title: "New Zealand", value: "nz" }, { title: "Company-wide", value: "company" },
            ] } },
            {
              name: "title",
              title: "Title",
              type: "string",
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
              name: "link",
              title: "Link",
              type: "url",
              description: "External link to the media item",
              validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
            },
            {
              name: "description",
      title: "Description",
              type: "array",
      of: [
        {
          type: "block",
          styles: [],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [{ name: "href", type: "url", title: "URL" }],
              },
            ],
          },
        },
      ],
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
      validation: (Rule) => Rule.min(1),
    },
  ],
});

