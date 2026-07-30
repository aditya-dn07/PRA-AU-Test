import { defineType } from "sanity";

export default defineType({
  name: "aboutSalesProcessSection",
  title: "About Sales Process Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Section Heading",
      type: "string",
      description: "Main title (e.g. 'Sales Process')",
      initialValue: "Sales Process",
    },
    {
      name: "steps",
      title: "Process Steps",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Step Title",
              type: "string",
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
                          },
            {
              name: "icon",
              title: "Icon Name",
              type: "string",
              description:
                "Optional: contact, agreement, check, settlement (used for line-art icon)",
            },
          ],
          preview: {
            select: { title: "title" },
            prepare({ title }) {
              return { title: title || "Step" };
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(6),
    },
  ],
});
