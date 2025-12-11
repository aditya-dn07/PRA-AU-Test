import { defineType } from "sanity";

export default defineType({
  name: "contactUsFormSection",
  title: "Contact Us Form Section",
  type: "document",
  fields: [
    {
      name: "formTitle",
      title: "Form Title",
      type: "string",
      description: "The title displayed above the contact form (e.g., 'We Love to Hear from You')",
      validation: (Rule) => Rule.required(),
    },
  ],
});

