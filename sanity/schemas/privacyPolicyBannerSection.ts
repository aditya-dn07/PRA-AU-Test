import { defineType } from "sanity";

export default defineType({
  name: "privacyPolicyBannerSection",
  title: "Privacy Policy Banner Section",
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
      description: "The label shown in the breadcrumb (e.g., 'Privacy Policy')",
      initialValue: "Privacy Policy",
    },
  ],
});

