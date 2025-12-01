import { defineType } from "sanity";

export default defineType({
  name: "resourcesContentSection",
  title: "Resources Content Section",
  type: "document",
  fields: [
    {
      name: "resourceCards",
      title: "Resource Cards",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Card Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "backgroundImage",
              title: "Background Image",
              type: "image",
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: "linkType",
              title: "Link Type",
              type: "string",
              options: {
                list: [
                  { title: "Single Link", value: "single" },
                  { title: "Multiple Links", value: "multiple" },
                ],
                layout: "radio",
              },
              initialValue: "single",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "singleLink",
              title: "Single Link",
              type: "object",
              fields: [
                {
                  name: "url",
                  title: "URL",
                  type: "string",
                  description: "Internal path (e.g., '/how-we-build') or external URL",
                },
                {
                  name: "linkText",
                  title: "Link Text",
                  type: "string",
                  description: "Text for the button (e.g., 'Know More')",
                  initialValue: "Know More",
                },
                {
                  name: "openInNewTab",
                  title: "Open in New Tab",
                  type: "boolean",
                  initialValue: false,
                },
              ],
              hidden: ({ parent }) => parent?.linkType !== "single",
            },
            {
              name: "multipleLinks",
              title: "Multiple Links",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    {
                      name: "url",
                      title: "URL",
                      type: "string",
                      description: "External URL",
                      validation: (Rule) => Rule.required().uri({ scheme: ["http", "https"] }),
                    },
                    {
                      name: "linkText",
                      title: "Link Text",
                      type: "string",
                      description: "Text for the button (e.g., '2 Bed Unit')",
                      validation: (Rule) => Rule.required(),
                    },
                  ],
                  preview: {
                    select: {
                      title: "linkText",
                      subtitle: "url",
                    },
                  },
                },
              ],
              hidden: ({ parent }) => parent?.linkType !== "multiple",
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const parent = context.parent as { linkType?: string };
                  if (parent?.linkType === "multiple" && (!value || !Array.isArray(value) || value.length === 0)) {
                    return "At least one link is required when using multiple links";
                  }
                  return true;
                }),
            },
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "linkType",
              media: "backgroundImage",
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || "Untitled Resource Card",
                subtitle: subtitle === "single" ? "Single Link" : "Multiple Links",
                media,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
  ],
});

