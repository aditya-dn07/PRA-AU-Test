import { defineType } from "sanity";

export default defineType({
  name: "blogsSidebarSection",
  title: "Blog Sidebar",
  type: "document",
  description:
    "Sidebar on desktop / inline on mobile: Popular Articles, Quick Links, Lead Magnet.",
  fields: [
    {
      name: "popularArticlesTitle",
      title: "Popular Articles Title",
      type: "string",
      initialValue: "Popular Articles",
    },
    {
      name: "popularArticles",
      title: "Popular Articles",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() },
            { name: "url", title: "URL", type: "string", description: "Internal path e.g. /blogs/slug", validation: (Rule) => Rule.required() },
          ],
          preview: {
            select: { title: "title" },
            prepare({ title }: { title?: string }) {
              return { title: title || "Article" };
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(5),
    },
    {
      name: "quickLinksTitle",
      title: "Quick Links Title",
      type: "string",
      initialValue: "Quick Links",
    },
    {
      name: "quickLinks",
      title: "Quick Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string", validation: (Rule) => Rule.required() },
            { name: "url", title: "URL", type: "string", validation: (Rule) => Rule.required() },
          ],
          preview: {
            select: { label: "label" },
            prepare({ label }: { label?: string }) {
              return { title: label || "Link" };
            },
          },
        },
      ],
    },
    {
      name: "leadMagnetTitle",
      title: "Lead Magnet Title",
      type: "string",
      initialValue: "Download First‑Home Buyer Checklist (Perth)",
    },
    {
      name: "leadMagnetButtonLabel",
      title: "Lead Magnet Button Label",
      type: "string",
      initialValue: "Download Checklist",
    },
    {
      name: "leadMagnetUrl",
      title: "Lead Magnet URL",
      type: "string",
      description: "Link to PDF or landing page",
    },
  ],
  preview: {
    prepare() {
      return { title: "Blog Sidebar" };
    },
  },
});
