import { defineType } from "sanity";

export default defineType({
  name: "homeFAQSection",
  title: "Home FAQ Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
    },
    {
      name: "showAllFAQs",
      title: "Show All FAQs",
      type: "boolean",
      description: "If enabled, shows all FAQs from the FAQ list",
      initialValue: true,
    },
    {
      name: "customFAQs",
      title: "Custom FAQs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "question",
              title: "Question",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "answer",
              title: "Answer",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    },
  ],
});

