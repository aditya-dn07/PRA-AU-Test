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
      validation: (Rule) => Rule.required(),
    },
    {
      name: "mainHeading",
      title: "Main Heading",
      type: "string",
      description: "The main heading text",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      description: "The description paragraph",
      validation: (Rule) => Rule.required(),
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
              validation: (Rule) => Rule.required(),
            },
            {
              name: "title",
              title: "Title",
              type: "string",
              validation: (Rule) => Rule.required(),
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
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: "image",
      title: "Right Side Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
  ],
});

