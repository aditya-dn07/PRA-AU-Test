import { defineType } from "sanity";

export default defineType({
  name: "investorsTestimonialsSection",
  title: "Investors Testimonials Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
      description: "e.g. What Our Partners Say",
      validation: (Rule) => Rule.required(),
      initialValue: "What Our Partners Say",
    },
    {
      name: "subtitle",
      title: "Subtitle / Description",
      type: "text",
      rows: 2,
      description:
        "e.g. Testimonials from investors, partners, or landowners can be featured here to build trust and credibility.",
      initialValue:
        "Testimonials from investors, partners, or landowners can be featured here to build trust and credibility.",
    },
    {
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [
        {
          type: "object",
          name: "testimonial",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "role", title: "Role / Context", type: "string" },
            {
              name: "content",
              title: "Quote / Content",
              type: "text",
              rows: 4,
            },
            {
              name: "image",
              title: "Image (optional)",
              type: "image",
              options: { hotspot: true },
            },
            {
              name: "rating",
              title: "Rating (1–5, optional)",
              type: "number",
              validation: (Rule) => Rule.min(1).max(5),
            },
          ],
          preview: {
            select: { name: "name", content: "content" },
            prepare: ({
              name,
              content,
            }: {
              name?: string;
              content?: string;
            }) => ({
              title: name || "Testimonial",
              subtitle: content ? content.slice(0, 50) + "…" : "",
            }),
          },
        },
      ],
    },
  ],
});
