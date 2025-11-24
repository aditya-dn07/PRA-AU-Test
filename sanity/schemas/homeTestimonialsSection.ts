import { defineType } from "sanity";

export default defineType({
  name: "homeTestimonialsSection",
  title: "Home Testimonials Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
      validation: (Rule) => Rule.required(),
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
              name: "name",
              title: "Customer Name",
              type: "string",
            },
            {
              name: "role",
              title: "Role/Title",
              type: "string",
            },
            {
              name: "content",
              title: "Testimonial Content",
              type: "text",
            },
            {
              name: "image",
              title: "Customer Image",
              type: "image",
              options: {
                hotspot: true,
              },
            },
            {
              name: "rating",
              title: "Rating",
              type: "number",
              validation: (Rule) => Rule.min(1).max(5),
            },
          ],
        },
      ],
    },
  ],
});

