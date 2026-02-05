import { defineType } from "sanity";

export default defineType({
  name: "aboutTestimonialsSection",
  title: "About Testimonials Section",
  type: "document",
  fields: [
    {
      name: "smallTitle",
      title: "Small Title",
      type: "string",
      description: "Small uppercase title (e.g., 'WORDS FROM OUR HAPPY CLIENTS')",
          },
    {
      name: "quoteIcon",
      title: "Quote Icon Image",
      type: "image",
      options: {
        hotspot: true,
      },
          },
    {
      name: "quoteIconAlt",
      title: "Quote Icon Alt Text",
      type: "string",
    },
    {
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "text",
              title: "Testimonial Text",
              type: "text",
                          },
            {
              name: "author",
              title: "Author Name",
              type: "string",
                          },
          ],
          preview: {
            select: {
              title: "author",
              subtitle: "text",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1),
    },
  ],
});


