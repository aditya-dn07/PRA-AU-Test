import { defineType } from "sanity";

export default defineType({
  name: "aboutContentSection",
  title: "About Content Section",
  type: "document",
  fields: [
    {
      name: "smallTitle",
      title: "Small Title",
      type: "string",
      description: "Small uppercase title (e.g., 'PRA DEVELOPMENTS')",
    },
    {
      name: "heading",
      title: "Main Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "mainImage",
      title: "Main Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "mainImageAlt",
      title: "Main Image Alt Text",
      type: "string",
    },
    {
      name: "experienceNumber",
      title: "Experience Number",
      type: "number",
      description: "The number shown in the experience badge (e.g., 4)",
      validation: (Rule) => Rule.required().min(0),
    },
    {
      name: "experienceLabel",
      title: "Experience Label",
      type: "string",
      description: "The label shown in the experience badge (e.g., 'YEARS EXPERIENCE')",
      initialValue: "YEARS EXPERIENCE",
    },
    {
      name: "paragraphs",
      title: "Content Paragraphs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "text",
              title: "Paragraph Text",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
      validation: (Rule) => Rule.min(1),
    },
    {
      name: "additionalParagraphs",
      title: "Additional Content Paragraphs",
      type: "array",
      description: "Paragraphs shown below the main content section",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "text",
              title: "Paragraph Text",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    },
    {
      name: "ctaButtonText",
      title: "CTA Button Text",
      type: "string",
      description: "Text shown on the call-to-action button",
    },
    {
      name: "ctaButtonLink",
      title: "CTA Button Link",
      type: "string",
      description: "URL or route for the CTA button",
    },
  ],
});


