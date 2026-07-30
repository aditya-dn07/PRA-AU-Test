import { defineType } from "sanity";

export default defineType({
  name: "buildingPhilosophySection",
  title: "Building Philosophy Section",
  type: "document",
  fields: [
    {
      name: "sectionTitle",
      title: "Section Title",
      type: "string",
            initialValue: "OUR BUILDING PHILOSOPHY",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
            initialValue: "Designed for Real Living",
    },
    {
      name: "bodyText",
      title: "Body Text",
      type: "text",
            initialValue:
        "We don't just build houses — we design homes that fit everyday life. Every layout, fixture and detail is thoughtfully planned for comfort, durability and practicality.",
    },
    {
      name: "features",
      title: "Features",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "icon",
              title: "Feature Image",
              type: "image",
              options: {
                hotspot: true,
              },
              description:
                "Image shown for this feature on the homepage. Leave empty to use the default (living room, bathroom, kitchen).",
            },
            {
              name: "title",
              title: "Title",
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
              description: "Optional short description under the title",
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
      validation: (Rule) => Rule.min(3).max(3),
      initialValue: [
        {
          title: "Modern open‑plan layouts",
        },
        {
          title: "Premium yet affordable finishes",
        },
        {
          title: "Smart space utilisation",
        },
      ],
    },
    {
      name: "linkText",
      title: "Link Text",
      type: "string",
            initialValue: "How we build",
    },
    {
      name: "linkUrl",
      title: "Link URL",
      type: "string",
            initialValue: "/how-we-build",
    },
  ],
  preview: {
    select: {
      title: "heading",
    },
  },
});
