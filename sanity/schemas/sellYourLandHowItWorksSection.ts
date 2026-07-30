import { defineType } from "sanity";

export default defineType({
  name: "sellYourLandHowItWorksSection",
  title: "Sell Your Land How It Works Section",
  type: "document",
  fields: [
    {
      name: "sectionTitle",
      title: "Section Title",
      type: "string",
      description: "The main title for the section (e.g., 'How It Works')",
      initialValue: "How It Works",
          },
    {
      name: "steps",
      title: "Steps",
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
              description: "SVG icon for this step",
                          },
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
              description: "Description text for this step",
                          },
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "description",
              media: "icon",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(10),
    },
  ],
});

