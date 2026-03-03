import { defineType } from "sanity";

export default defineType({
  name: "warrantiesGuaranteesContentSection",
  title: "Warranties & Guarantees Content Section",
  type: "document",
  fields: [
    {
      name: "quickAnswerLabel",
      title: "Quick Answer: Label",
      type: "string",
      description:
        'Small label above the quick answer (e.g. "Quick Answer (AI Summary: Critical)")',
    },
    {
      name: "quickAnswerQuestion",
      title: "Quick Answer: Question",
      type: "string",
      description: "e.g. Do new townhouses in Perth come with warranties?",
    },
    {
      name: "quickAnswerAnswer",
      title: "Quick Answer: Answer",
      type: "text",
      description: "Short answer (AI summary / critical info)",
    },
    {
      name: "sections",
      title: "Content Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "heading",
              title: "Section Heading",
              type: "string",
            },
            {
              name: "content",
              title: "Content",
              type: "array",
              of: [
                {
                  type: "block",
                  styles: [
                    { title: "Normal", value: "normal" },
                    { title: "H3", value: "h3" },
                    { title: "H4", value: "h4" },
                  ],
                  lists: [{ title: "Bullet", value: "bullet" }],
                },
              ],
            },
            {
              name: "items",
              title: "List Items",
              type: "array",
              of: [{ type: "string" }],
              description: "Optional bullet list (alternative to rich text)",
            },
          ],
          preview: {
            select: { title: "heading" },
            prepare({ title }) {
              return { title: title || "Untitled Section" };
            },
          },
        },
      ],
    },
    {
      name: "faqTitle",
      title: "FAQ Section Title",
      type: "string",
      description: "Title for the FAQs section (e.g. FAQs)",
    },
    {
      name: "faqItems",
      title: "FAQ Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "question", title: "Question", type: "string" },
            { name: "answer", title: "Answer", type: "text" },
          ],
          preview: {
            select: { title: "question" },
            prepare({ title }) {
              return { title: title || "FAQ" };
            },
          },
        },
      ],
    },
    {
      name: "ctaHeading",
      title: "Final CTA Heading",
      type: "string",
    },
    {
      name: "ctaText",
      title: "Final CTA Text",
      type: "text",
    },
    {
      name: "ctaButtons",
      title: "Final CTA Buttons",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "url", title: "URL", type: "string" },
          ],
        },
      ],
    },
    {
      name: "trustStripItems",
      title: "Trust Strip Items",
      type: "array",
      description:
        "Items shown in the small strip under the quick answer (e.g. Statutory warranties, Quality assured, Peace of mind). If empty, defaults will be used.",
      of: [{ type: "trustStripItem" }],
    },
    {
      name: "warrantyQuestions",
      title: "Common Buyer Questions About Warranties",
      type: "array",
      description:
        "Q&A items for the 'Common Buyer Questions About Warranties' section. If empty, helpful defaults will be shown.",
      of: [
        {
          type: "object",
          fields: [
            { name: "question", title: "Question", type: "string" },
            { name: "answer", title: "Answer", type: "text" },
          ],
          preview: {
            select: { title: "question" },
            prepare({ title }) {
              return {
                title: title || "Warranty question",
              };
            },
          },
        },
      ],
    },
    {
      name: "legalWarrantyPoints",
      title: "Legal (Statutory) Warranty Points",
      type: "array",
      description:
        "Bullet points for the 'Legal (Statutory) Warranties' card. If empty, defaults will be used.",
      of: [{ type: "string" }],
    },
    {
      name: "developerGuaranteePoints",
      title: "Developer Guarantee Points",
      type: "array",
      description:
        "Bullet points for the 'Developer Guarantees' card. If empty, defaults will be used.",
      of: [{ type: "string" }],
    },
  ],
});
