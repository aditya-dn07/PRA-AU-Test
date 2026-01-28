import { defineType } from "sanity";

export default defineType({
  name: "blogsInternalCtaSection",
  title: "Internal CTA Block",
  type: "document",
  description:
    "Mid-page CTA below the blog listing. Converts blog traffic into leads (View Projects, Contact PRA).",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "Looking for Homes in Belmont or Perth?",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "text",
      title: "Text",
      type: "text",
      rows: 2,
      initialValue:
        "Explore our current projects or speak with our team about available and upcoming homes.",
    },
    {
      name: "primaryButtonLabel",
      title: "Primary Button Label",
      type: "string",
      initialValue: "View Projects",
    },
    {
      name: "primaryButtonUrl",
      title: "Primary Button URL",
      type: "string",
      initialValue: "/properties",
      description: "Internal path e.g. /properties",
    },
    {
      name: "secondaryButtonLabel",
      title: "Secondary Button Label",
      type: "string",
      initialValue: "Contact PRA",
    },
    {
      name: "secondaryButtonUrl",
      title: "Secondary Button URL",
      type: "string",
      initialValue: "/contact-us",
      description: "Internal path e.g. /contact-us",
    },
  ],
  preview: {
    prepare() {
      return { title: "Internal CTA Block" };
    },
  },
});
