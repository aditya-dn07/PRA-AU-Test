import { defineType } from "sanity";

export default defineType({
  name: "aboutCTASection",
  title: "About CTA Section",
  type: "document",
  fields: [
    {
      name: "buttonText",
      title: "Button Text",
      type: "string",
      description: "Text displayed on the CTA button",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "buttonLink",
      title: "Button Link",
      type: "string",
      description: "URL or route for the button (e.g., '/contact', '#contact')",
    },
    {
      name: "newsletterText",
      title: "Newsletter Text",
      type: "string",
      description: "Text for newsletter subscription (e.g., 'Subscribe to our Newsletter')",
    },
  ],
});

