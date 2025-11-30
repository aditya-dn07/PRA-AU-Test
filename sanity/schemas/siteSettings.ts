import { defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site SEO Settings",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Site Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "description",
      title: "Site Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "ogImage",
      title: "Open Graph Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "rawHeader",
      title: "Raw Header",
      description: "GTM Header Script/HTML (Language- HTML, Script)",
      type: "text",
      rows: 10,
    },
    {
      name: "gtmBodyScript",
      title: "GTM Body Script/HTML",
      description: "GTM Body Script/HTML (Language- HTML, No Script)",
      type: "text",
      rows: 10,
    },
    {
      name: "siteIcon",
      title: "Site Icon",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "searchEngineVisibility",
      title: "Search engine visibility",
      description:
        "This tag is to set Indexing/deindexing the whole website",
      type: "string",
      options: {
        list: [
          {
            title: "Index, Follow",
            value: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          },
          {
            title: "No Index, No Follow",
            value: "noindex, nofollow",
          },
          {
            title: "Index, No Follow",
            value: "index, nofollow",
          },
          {
            title: "No Index, Follow",
            value: "noindex, follow",
          },
        ],
      },
    },
    {
      name: "structuredData",
      title: "Structured Data (JSON-LD)",
      description: "JSON-LD structured data for LocalBusiness schema",
      type: "text",
      rows: 15,
    },
  ],
});

