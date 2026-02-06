import { defineType } from "sanity";

export default defineType({
  name: "propertiesBannerSection",
  title: "Properties Banner Section",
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
      description: "The label shown in the breadcrumb (e.g., 'Properties')",
      initialValue: "Properties",
    },
    {
      name: "viewPropertyButtonText",
      title: "View Property Button Text",
      type: "string",
      description: "Text for the View Property button on property cards",
      initialValue: "View Property",
    },
  ],
});

