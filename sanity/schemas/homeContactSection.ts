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
            initialValue: "CONTACT US",
    },
    {
      name: "content",
      title: "Content Text",
      type: "text",
            initialValue:
        "Contact us today to book a visit and take the first step towards discovering your perfect house.",
    },
    {
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.email(),
      initialValue: "paiman@pradevelopments.com.au",
    },
    {
      name: "phone",
      title: "Phone",
      type: "string",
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
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Describe the image for visitors using screen readers",
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "heading",
    },
  },
});
