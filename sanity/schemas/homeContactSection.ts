import { defineType } from "sanity";

export default defineType({
  name: "homeContactSection",
  title: "Home Contact Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "CONTACT US",
    },
    {
      name: "content",
      title: "Content Text",
      type: "text",
      validation: (Rule) => Rule.required(),
      initialValue:
        "Contact us today to book a visit and take the first step towards discovering your perfect house.",
    },
    {
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
      initialValue: "paiman@pradevelopments.com.au",
    },
    {
      name: "phone",
      title: "Phone",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "+61 424 715 722",
    },
    {
      name: "image",
      title: "Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Image displayed on the left side of the contact section",
    },
  ],
  preview: {
    select: {
      title: "heading",
    },
  },
});
