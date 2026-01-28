import { defineType } from "sanity";

export default defineType({
  name: "blogsCategoryFiltersSection",
  title: "Blog Category Filters",
  type: "document",
  description:
    "Filter bar shown below the hero on /blogs. These are UI filters only (no separate category pages). Assign Category on each Blog Post in Sanity to control which posts show under each filter.",
  fields: [
    {
      name: "filters",
      title: "Filter options",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "label",
              title: "Label",
              type: "string",
              description: "Text shown in the filter bar (e.g. All Articles, Townhouses)",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "value",
              title: "Value",
              type: "string",
              description:
                "Slug used for filtering. Use empty string for 'All Articles'. Must match the Category value on Blog Posts (e.g. townhouses, first-home-buyers).",
            },
          ],
          preview: {
            select: { label: "label" },
            prepare({ label }: { label?: string }) {
              return { title: label || "Filter" };
            },
          },
        },
      ],
      validation: (Rule) =>
        Rule.required().min(1).error("Add at least one filter (e.g. All Articles)."),
    },
  ],
  preview: {
    prepare() {
      return { title: "Blog Category Filters" };
    },
  },
});
