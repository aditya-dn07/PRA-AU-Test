import { defineType } from "sanity";

export default defineType({
  name: "investorsWhyInvestSection",
  title: "Investors Why Invest Section",
  type: "document",
  fields: [
    {
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "Small uppercase text above heading (e.g. WHERE MODERN LIVING MEETS PREMIUM BUILD)",
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "e.g. Why Invest in New Developments?",
          },
    {
      name: "introParagraph",
      title: "Intro Paragraph",
      type: "text",
      rows: 3,
      description:
        "New residential developments offer distinct advantages for both first-time and experienced property investors.",
    },
    {
      name: "benefits",
      title: "Benefits",
      type: "array",
      of: [
        {
          type: "object",
          name: "benefit",
          fields: [
            { name: "title", type: "string", title: "Title" },
            {
              name: "description",
      type: "array",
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
      ],
              title: "Description",
            },
          ],
          preview: {
            select: { title: "title" },
            prepare: ({ title }: { title?: string }) => ({
              title: title || "Benefit",
            }),
          },
        },
      ],
    },
    {
      name: "closingParagraph",
      title: "Closing Paragraph",
      type: "text",
      rows: 2,
      initialValue:
        "This approach helps investors build resilient property portfolios without unnecessary complexity.",
    },
    {
      name: "showImagePanel",
      title: "Show Image + Panel Block",
      type: "boolean",
      initialValue: false,
      description: "Show image (left) + dark text panel (right) at bottom",
    },
    {
      name: "panelImage",
      title: "Panel Block Image",
      type: "image",
      options: { hotspot: true },
      hidden: ({ parent }) => !parent?.showImagePanel,
    },
    {
      name: "panelHeading",
      title: "Panel Heading",
      type: "string",
      description: "e.g. Prime Location",
      hidden: ({ parent }) => !parent?.showImagePanel,
    },
    {
      name: "panelText",
      title: "Panel Text",
      type: "text",
      rows: 4,
      hidden: ({ parent }) => !parent?.showImagePanel,
    },
  ],
});
