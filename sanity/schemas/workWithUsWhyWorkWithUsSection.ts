import { defineType } from "sanity";

export default defineType({
  name: "workWithUsWhyWorkWithUsSection",
  title: "Work With Us Why Work With Us Section",
  type: "document",
  fields: [
    {
      name: "smallTitle",
      title: "Small Title",
      type: "string",
      description: "The small uppercase title (e.g., 'Why Work With Us')",
      initialValue: "Why Work With Us",
          },
    {
      name: "mainHeading",
      title: "Main Heading",
      type: "string",
      description: "The main heading text",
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
      description: "The description paragraph",
          },
    {
      name: "benefits",
      title: "Benefits",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "icon",
              title: "Icon",
              type: "image",
              options: {
                hotspot: true,
              },
                          },
            {
              name: "title",
              title: "Title",
              type: "string",
                          },
          ],
          preview: {
            select: {
              title: "title",
              media: "icon",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1),
    },
    {
      name: "image",
      title: "Right Side Image",
      type: "image",
      options: {
        hotspot: true,
      },
          },
  ],
});

