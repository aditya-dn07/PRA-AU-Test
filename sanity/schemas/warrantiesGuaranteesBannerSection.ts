import { defineType } from "sanity";

export default defineType({
  name: "warrantiesGuaranteesBannerSection",
  title: "Warranties & Guarantees Banner Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Banner Title (H1)",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
      description: "Short line below the H1 (e.g. Understand the warranties...)",
    },
    {
      name: "intro",
      title: "Intro Paragraph",
      type: "text",
      description: "Intro text (e.g. At PRA Developments, we believe...)",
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
      description: "Label shown in breadcrumb (e.g. Warranties & Guarantees)",
      initialValue: "Warranties & Guarantees",
    },
  ],
});
