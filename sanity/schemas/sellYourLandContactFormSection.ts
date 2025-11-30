import { defineType } from "sanity";

export default defineType({
  name: "sellYourLandContactFormSection",
  title: "Sell Your Land Contact Form Section",
  type: "document",
  fields: [
    {
      name: "formTitle",
      title: "Form Title",
      type: "string",
      description: "The title for the contact form (e.g., 'Why Wait? Contact Us Today!')",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "image",
      title: "Left Side Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
  ],
});

