import { defineType } from "sanity";

export default defineType({
  name: "propertiesIn",
  title: "Properties In",
  type: "document",
  fields: [
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "The URL slug for this property page (e.g., 'off-the-plan-properties-in-christchurch')",
      options: {
        source: "bannerSection.heading",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "seoSettings",
      title: "SEO Settings",
      type: "object",
      fields: [
        {
          name: "title",
          title: "Page Title",
          type: "string",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "description",
          title: "Meta Description",
          type: "text",
          validation: (Rule) => Rule.required().max(160),
        },
        {
          name: "keywords",
          title: "Keywords",
          type: "array",
          of: [{ type: "string" }],
        },
        {
          name: "ogImage",
          title: "Open Graph Image",
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
    },
    {
      name: "bannerSection",
      title: "Banner Section",
      type: "object",
      fields: [
        {
          name: "title",
          title: "Banner Title",
          type: "string",
          description: "The subtitle text (e.g., 'A New Standard of Living')",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "heading",
          title: "Banner Heading",
          type: "string",
          description: "The main heading (e.g., 'Off the Plan Properties for Sale in Christchurch')",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "backgroundImage",
          title: "Background Image",
          type: "image",
          options: {
            hotspot: true,
          },
          validation: (Rule) => Rule.required(),
        },
      ],
    },
    {
      name: "boldVisionSection",
      title: "Bold Vision Section",
      type: "object",
      fields: [
        {
          name: "heading",
          title: "Heading",
          type: "string",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "text",
          title: "Text",
          type: "text",
          validation: (Rule) => Rule.required(),
        },
      ],
    },
    {
      name: "livingInCCSection",
      title: "Living In Christchurch Section",
      type: "object",
      description: "Optional section for townhouses and similar pages",
      fields: [
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description: "The small uppercase heading (e.g., 'LIVING IN CHRISTCHURCH')",
          initialValue: "LIVING IN CHRISTCHURCH",
        },
        {
          name: "mainHeading",
          title: "Main Heading",
          type: "string",
          description: "The main heading text",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "bodyText",
          title: "Body Text",
          type: "text",
          description: "The body text content",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "image",
          title: "Image",
          type: "image",
          options: {
            hotspot: true,
          },
          description: "Optional image. If not provided, Google Maps will be shown",
        },
        {
          name: "imageAlt",
          title: "Image Alt Text",
          type: "string",
          description: "Alt text for the image",
          initialValue: "Christchurch landscape",
        },
      ],
    },
    {
      name: "benefitsSection",
      title: "Benefits Section",
      type: "object",
      fields: [
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description: "Optional small heading (for BenefitsTownhouses style, e.g., 'Our Strengths & Commitments')",
        },
        {
          name: "heading",
          title: "Main Heading",
          type: "string",
          description: "The main heading for the benefits section",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "benefits",
          title: "Benefits",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "iconType",
                  title: "Icon Type",
                  type: "string",
                  options: {
                    list: [
                      { title: "Image", value: "image" },
                      { title: "Inline SVG", value: "inline" },
                    ],
                    layout: "radio",
                  },
                  initialValue: "image",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "icon",
                  title: "Icon Image",
                  type: "image",
                  options: {
                    hotspot: true,
                  },
                  hidden: ({ parent }) => parent?.iconType !== "image",
                  validation: (Rule) =>
                    Rule.custom((value, context) => {
                      const parent = context.parent as { iconType?: string };
                      if (parent?.iconType === "image" && !value) {
                        return "Icon image is required when icon type is 'Image'";
                      }
                      return true;
                    }),
                },
                {
                  name: "title",
                  title: "Title",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "description",
                  title: "Description",
                  type: "text",
                  validation: (Rule) => Rule.required(),
                },
              ],
              preview: {
                select: {
                  title: "title",
                  subtitle: "description",
                  media: "icon",
                },
              },
            },
          ],
          validation: (Rule) => Rule.required().min(1),
        },
      ],
    },
    {
      name: "faqSection",
      title: "FAQ Section",
      type: "object",
      fields: [
        {
          name: "faqType",
          title: "FAQ Type",
          type: "string",
          options: {
            list: [
              { title: "Use Predefined FAQ", value: "predefined" },
              { title: "Custom FAQ", value: "custom" },
            ],
            layout: "radio",
          },
          initialValue: "predefined",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "pageIdentifier",
          title: "FAQ Page Identifier",
          type: "string",
          description: "The FAQ page identifier (e.g., 'off-the-plan', 'townhouse', 'general') used to fetch FAQ data from faq.json",
          initialValue: "general",
          hidden: ({ parent }) => parent?.faqType !== "predefined",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { faqType?: string };
              if (parent?.faqType === "predefined" && !value) {
                return "FAQ page identifier is required when using predefined FAQ";
              }
              return true;
            }),
        },
        {
          name: "customTitle",
          title: "Custom FAQ Title",
          type: "string",
          description: "Custom title for the FAQ section (e.g., 'Townhouse FAQs')",
          hidden: ({ parent }) => parent?.faqType !== "custom",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { faqType?: string };
              if (parent?.faqType === "custom" && !value) {
                return "Custom FAQ title is required when using custom FAQ";
              }
              return true;
            }),
        },
        {
          name: "customQuestions",
          title: "Custom FAQ Questions",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "id",
                  title: "ID",
                  type: "number",
                  description: "Unique identifier for the question",
                  validation: (Rule) => Rule.required(),
                },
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
              preview: {
                select: {
                  title: "question",
                  subtitle: "answer",
                },
              },
            },
          ],
          hidden: ({ parent }) => parent?.faqType !== "custom",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { faqType?: string };
              if (parent?.faqType === "custom" && (!value || value.length === 0)) {
                return "At least one custom question is required when using custom FAQ";
              }
              return true;
            }),
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "bannerSection.heading",
      subtitle: "slug.current",
      media: "bannerSection.backgroundImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled Property Page",
        subtitle: subtitle ? `/${subtitle}` : "No slug",
        media,
      };
    },
  },
});

