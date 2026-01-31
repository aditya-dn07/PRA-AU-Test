import { defineType } from "sanity";

export default defineType({
  name: "blogsFeaturedArticlesSection",
  title: "Featured Articles",
  type: "document",
  description:
    "3 large pinned/featured cards at the top of the blogs page. Manual selection with internal links.",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
      initialValue: "Featured Articles",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "articles",
      title: "Articles",
      type: "array",
      description:
        "Leave empty to hide the Featured Articles block on the blogs page. Up to 6 articles.",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
              description: "Card title (e.g. Is Belmont a Good Suburb to Buy in Perth?)",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "url",
              title: "Link (internal path)",
              type: "string",
              description: "Internal path e.g. /locations/belmont/ or /buying-off-the-plan/",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "excerpt",
              title: "Excerpt",
              type: "text",
              rows: 2,
            },
            {
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
            },
          ],
          preview: {
            select: { title: "title" },
            prepare({ title }: { title?: string }) {
              return { title: title || "Article" };
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(6).min(0),
    },
  ],
  preview: {
    prepare() {
      return { title: "Featured Articles" };
    },
  },
});
