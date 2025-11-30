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
      validation: (Rule) => Rule.required(),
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
              validation: (Rule) => Rule.required(),
            },
            {
              name: "title",
              title: "Step Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "description",
              title: "Description",
              type: "text",
              description: "Description text for this step",
              validation: (Rule) => Rule.required(),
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
      validation: (Rule) => Rule.required().min(1).max(10),
    },
  ],
});

