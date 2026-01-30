import { defineType } from "sanity";

export default defineType({
  name: "investorsBuildValueSection",
  title: "Investors Let's Build Value Together Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "e.g. Let's Build Value Together",
      validation: (Rule) => Rule.required(),
      initialValue: "Let's Build Value Together",
    },
    {
      name: "introParagraph",
      title: "Intro Paragraph",
      type: "text",
      rows: 3,
      description:
        "e.g. If you're looking to invest with a development partner who prioritises transparency, quality, and long-term performance...",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "cta1Text",
      title: "First CTA Text",
      type: "string",
      description: "e.g. Speak with our investment team",
      initialValue: "Speak with our investment team",
    },
    {
      name: "cta1Link",
      title: "First CTA Link",
      type: "string",
      description: "e.g. /contact-us",
      initialValue: "/contact-us",
    },
    {
      name: "cta2Text",
      title: "Second CTA Text",
      type: "string",
      description: "e.g. Register your interest in upcoming opportunities",
      initialValue: "Register your interest in upcoming opportunities",
    },
    {
      name: "cta2Link",
      title: "Second CTA Link",
      type: "string",
      description: "e.g. /contact-us or #register",
      initialValue: "/contact-us",
    },
    {
      name: "image",
      title: "Section Image",
      type: "image",
      options: { hotspot: true },
      description: "Optional image (e.g. right column or below CTAs)",
    },
  ],
});
