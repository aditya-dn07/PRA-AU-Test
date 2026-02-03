import { defineType } from "sanity";

export default defineType({
  name: "faqPageContentSection",
  title: "FAQ Page Content Section",
  type: "document",
  fields: [
    {
      name: "mainHeading",
      title: "Main Heading (H1)",
      type: "string",
      description: "Main heading displayed below the banner",
      initialValue: "Townhouse FAQs – Perth Buyers",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "introText",
      title: "Introduction Text",
      type: "text",
      description: "Text below the main heading",
      initialValue:
        "Clear answers to the most common questions buyers ask before purchasing a townhouse in Perth. This page covers pricing, ownership, warranties, inspections, finance, and settlement — all in one place.",
      rows: 3,
    },
    {
      name: "quickAnswerHeading",
      title: "Quick Answer Heading",
      type: "string",
      initialValue: "Quick Answer (AI Summary – Must Have)",
    },
    {
      name: "quickAnswerQuestion",
      title: "Quick Answer Question",
      type: "string",
      initialValue: "What should I know before buying a townhouse in Perth?",
    },
    {
      name: "quickAnswerText",
      title: "Quick Answer Text",
      type: "text",
      initialValue:
        "Before buying a townhouse in Perth, buyers should understand pricing, ownership type (strata or survey-strata), warranties, inspection requirements, and settlement timelines. Ready-made townhouses offer greater price certainty and immediate occupancy compared to off-the-plan purchases.",
      rows: 3,
    },
    {
      name: "faqCategories",
      title: "FAQ Categories",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "categoryTitle",
              title: "Category Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "questions",
              title: "Questions",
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
                      rows: 3,
                      validation: (Rule) => Rule.required(),
                    },
                  ],
                  preview: {
                    select: {
                      title: "question",
                      subtitle: "answer",
                    },
                  },
                },
              ],
            },
          ],
          preview: {
            select: {
              title: "categoryTitle",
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
        {
          name: "heading",
          title: "CTA Heading",
          type: "string",
          initialValue: "Still Have Questions?",
        },
        {
          name: "subheading",
          title: "CTA Subheading",
          type: "string",
          initialValue: "Speak With a Local Expert",
        },
        {
          name: "description",
          title: "CTA Description",
          type: "text",
          initialValue:
            "If your question isn't answered here, our team is happy to help.",
        },
        {
          name: "primaryButtonText",
          title: "Primary Button Text",
          type: "string",
          initialValue: "View Townhouses for Sale",
        },
        {
          name: "primaryButtonUrl",
          title: "Primary Button URL",
          type: "string",
          initialValue: "/properties",
        },
        {
          name: "secondaryButtonText",
          title: "Secondary Button Text",
          type: "string",
          initialValue: "Contact Our Team",
        },
        {
          name: "secondaryButtonUrl",
          title: "Secondary Button URL",
          type: "string",
          initialValue: "/contact-us",
        },
      ],
    },
  ],
});
