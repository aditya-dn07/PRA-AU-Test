import { defineType } from "sanity";

export default defineType({
  name: "investorsFAQSection",
  title: "Investors FAQ Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
      description: "e.g. Frequently Asked Questions",
      initialValue: "Frequently Asked Questions",
    },
    {
      name: "items",
      title: "FAQ Items",
      type: "array",
      of: [
        {
          type: "object",
          name: "faqItem",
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
              rows: 3,
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: { question: "question" },
            prepare: ({ question }: { question?: string }) => ({
              title: question || "FAQ item",
            }),
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
  ],
});
