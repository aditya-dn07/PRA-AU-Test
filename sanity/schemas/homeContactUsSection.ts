import { defineType } from "sanity";

export default defineType({
  name: "homeContactUsSection",
  title: "Home Contact Us Section",
  type: "document",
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
      name: "image",
      title: "Section Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
  ],
});

