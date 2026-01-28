import { defineType } from "sanity";

export default defineType({
  name: "blogsBannerSection",
  title: "Blogs Banner Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Banner Title",
      type: "string",
      description: "Optional override for banner title (page uses a fixed H1 for SEO).",
    },
    {
      name: "introText",
      title: "Intro Text",
      type: "text",
      rows: 3,
      description:
        "2–3 lines under the H1. Default: Practical guides, market insights, and buyer education from PRA Developments — focused on Perth, with a strong emphasis on Belmont and surrounding suburbs.",
    },
    {
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "breadcrumbLabel",
      title: "Breadcrumb Label",
      type: "string",
      description: "The label shown in the breadcrumb (e.g., 'Blogs')",
      initialValue: "Blogs",
    },
  ],
});

