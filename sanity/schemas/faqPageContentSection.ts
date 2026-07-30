import { defineType } from "sanity";

export default defineType({
  name: "faqPageContentSection",
  title: "FAQ Page Content Section",
  type: "document",
  fields: [
    {
      name: "mainHeading",
      title: "Section Heading",
      type: "string",
      description: "Heading shown next to the FAQ list (e.g. Frequently Asked Questions)",
      initialValue: "Frequently Asked Questions",
    },
    {
      name: "faqs",
      title: "FAQ List",
      type: "array",
      description: "Single list of questions and answers. Order is preserved.",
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
              type: "array",
              of: [{ type: "block" }],
              description: "Rich text: paragraphs, bold, italic, lists.",
            },
          ],
          preview: {
            select: { question: "question" },
            prepare({ question }: { question?: string }) {
              const q = question || "Untitled";
              return { title: q.length > 60 ? q.slice(0, 60) + "…" : q };
            },
          },
        },
      ],
    },
    {
      name: "ctaSection",
      title: "CTA Section",
      type: "object",
      fields: [
        { name: "heading", title: "CTA Heading", type: "string", initialValue: "Still Have Questions?" },
        { name: "subheading", title: "CTA Subheading", type: "string", initialValue: "Speak With a Local Expert" },
        { name: "description",
      title: "CTA Description", type: "array",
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
      ], initialValue: "If your question isn't answered here, our team is happy to help." },
        { name: "primaryButtonText", title: "Primary Button Text", type: "string", initialValue: "View Properties" },
        { name: "primaryButtonUrl", title: "Primary Button URL", type: "string", initialValue: "/properties" },
        { name: "secondaryButtonText", title: "Secondary Button Text", type: "string", initialValue: "Contact Our Team" },
        { name: "secondaryButtonUrl", title: "Secondary Button URL", type: "string", initialValue: "/contact-us" },
      ],
    },
  ],
});
