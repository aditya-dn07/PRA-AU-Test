import { defineType } from "sanity";

export default defineType({
  name: "faqPageBannerSection",
  title: "FAQ Page Banner Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Banner Title",
      type: "string",
      description: "Main title displayed in the banner",
      initialValue: "Frequently Asked Questions",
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
    {
      name: "breadcrumbLabel",
      title: "Breadcrumb Label",
      type: "string",
      description: "The label shown in the breadcrumb (e.g., 'FAQs')",
      initialValue: "FAQs",
    },
  ],
});
