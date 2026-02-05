import { defineType } from "sanity";

export default defineType({
  name: "aboutBannerSection",
  title: "About Banner Section",
  type: "document",
  fields: [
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
      description: "The label shown in the breadcrumb (e.g., 'About Us')",
      initialValue: "About Us",
    },
  ],
});


