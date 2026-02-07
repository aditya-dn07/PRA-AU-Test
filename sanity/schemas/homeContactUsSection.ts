import { defineType } from "sanity";

export default defineType({
  name: "homeContactUsSection",
  title: "Contact Us Carousel (Sales & Developer Pages)",
  type: "document",
  description:
    "Carousel images used in the Contact Us section on all sales and developer SEO pages (e.g. perth-townhouse-developers, belmont-homes). Edit images here to change them across all pages.",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
    },
    {
      name: "contactInfo",
      title: "Contact Information",
      type: "object",
      fields: [
        {
          name: "phone",
          title: "Phone Number",
          type: "string",
        },
        {
          name: "email",
          title: "Email",
          type: "string",
        },
        {
          name: "address",
          title: "Address",
          type: "text",
        },
      ],
    },
    {
      name: "images",
      title: "Carousel Images",
      type: "array",
      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
      description: "Images used in the left-side carousel of the Contact Us section.",
    },
  ],
});

