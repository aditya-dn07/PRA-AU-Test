import { defineType } from "sanity";

export default defineType({
  name: "propertiesFAQsSection",
  title: "Properties FAQs Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Section Heading",
      type: "string",
            initialValue: "Property FAQs",
    },
    {
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "question",
              title: "Question",
              type: "string",
                          },
            {
              name: "answer",
              title: "Answer",
              type: "text",
                          },
          ],
          preview: {
            select: {
              title: "question",
            },
          },
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "heading",
    },
  },
});
