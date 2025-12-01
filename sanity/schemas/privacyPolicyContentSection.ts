import { defineType } from "sanity";

export default defineType({
  name: "privacyPolicyContentSection",
  title: "Privacy Policy Content Section",
  type: "document",
  fields: [
    {
      name: "lastUpdated",
      title: "Last Updated Date",
      type: "date",
      description: "The date when the privacy policy was last updated",
    },
    {
      name: "introText",
      title: "Introduction Text",
      type: "text",
      description: "The introductory paragraph that appears after 'Last Updated'",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "sections",
      title: "Content Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "heading",
              title: "Section Heading",
              type: "string",
            },
            {
              name: "content",
              title: "Content",
              type: "array",
              of: [
                {
                  type: "block",
                  styles: [
                    { title: "Normal", value: "normal" },
                    { title: "H3", value: "h3" },
                    { title: "H4", value: "h4" },
                  ],
                  lists: [{ title: "Bullet", value: "bullet" }],
                },
              ],
            },
            {
              name: "items",
              title: "List Items",
              type: "array",
              of: [{ type: "string" }],
              description: "Optional bullet list items (alternative to rich text)",
            },
          ],
          preview: {
            select: {
              title: "heading",
            },
            prepare({ title }) {
              return {
                title: title || "Untitled Section",
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1),
    },
  ],
});

