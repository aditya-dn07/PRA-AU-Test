import { defineType } from "sanity";

export default defineType({
  name: "homeMarqueeSection",
  title: "Home Marquee Section",
  type: "document",
  fields: [
    {
      name: "items",
      title: "Marquee Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "text",
              title: "Text",
              type: "string",
            },
            {
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true,
              },
            },
          ],
        },
      ],
    },
  ],
});

