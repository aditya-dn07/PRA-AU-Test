import { defineType } from "sanity";

export default defineType({
  name: "blogsFooterCtaSection",
  title: "Blog Footer CTA",
  type: "document",
  description: "Strong CTA at the bottom of the blogs page — Ready to Buy or Invest, Request Pricing & Availability.",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "Ready to Buy or Invest in Perth?",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "text",
      title: "Text",
      type: "text",
      rows: 2,
      initialValue:
        "Our team can help you understand pricing, availability and the right option for your situation.",
    },
    {
      name: "buttonLabel",
      title: "Button Label",
      type: "string",
      initialValue: "Request Pricing & Availability",
    },
    {
      name: "buttonUrl",
      title: "Button URL",
      type: "string",
      initialValue: "/contact-us",
      description: "Internal path e.g. /contact-us",
    },
  ],
  preview: {
    prepare() {
      return { title: "Blog Footer CTA" };
    },
  },
});
