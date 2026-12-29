import { defineType } from "sanity";

export default defineType({
  name: "contactUsBannerSection",
  title: "Contact Us Banner Section",
  type: "document",
  fields: [
    {
      name: "backgroundImageApprovedForAustralia",
      title: "Background image approved for Australia",
      type: "boolean",
    },
    {
      name: "title",
      title: "Banner Title",
      type: "string",
          },
    {
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
          },
    {
      name: "breadcrumbLabel",
      title: "Breadcrumb Label",
      type: "string",
      description: "The label shown in the breadcrumb (e.g., 'Contact Us')",
      initialValue: "Contact Us",
    },
  ],
});

