import { defineType } from "sanity";

export default defineType({
  name: "whatWeDoSection",
  title: "What We Do Section",
  type: "document",
  fields: [
    {
      name: "sectionTitle",
      title: "Section Title",
      description: "Small title above the main heading (e.g., 'What We Do')",
      type: "string",
    },
    {
      name: "heading",
      title: "Main Heading",
      description: "Main heading for the section (H2)",
      type: "string",
    },
    {
      name: "image",
      title: "Section Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "services",
      title: "Services",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Service Title",
              type: "string",
                          },
            {
              name: "description",
      title: "Service Description",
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
              name: "url",
              title: "Read More Link URL",
              description: "Internal page URL for the 'Read more' button (e.g. /perth-homes-developers)",
              type: "string",
            },
          ],
          preview: {
            select: {
              title: "title",
              description: "description",
            },
            prepare({ title, description }) {
              return {
                title: title || "Untitled Service",
                subtitle: description
                  ? description.substring(0, 60) + "..."
                  : "No description",
              };
            },
          },
        },
      ],
    },
    {
      name: "internalLinks",
      title: "Internal Links",
      description: "Links displayed at the bottom of the section",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "label",
              title: "Link Label",
              type: "string",
                          },
            {
              name: "url",
              title: "Link URL",
              type: "string",
                          },
          ],
          preview: {
            select: {
              label: "label",
              url: "url",
            },
            prepare({ label, url }) {
              return {
                title: label || "Untitled Link",
                subtitle: url || "No URL",
              };
            },
          },
        },
      ],
    },
  ],
});
