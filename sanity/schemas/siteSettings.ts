import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site SEO Settings",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Site Title",
      type: "string",
          }),
    defineField({
      name: "description",
      title: "Site Description",
      type: "array",
      of: [
        {
          type: "block",
          styles: [],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [{ name: "href", type: "url", title: "URL" }],
              },
            ],
          },
        },
      ],
          }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "ogImage",
      title: "Open Graph Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "twitterSite",
      title: "Default Twitter/X Handle",
      type: "string",
      initialValue: "@PRADevelopments",
      description:
        "Default twitter:site value used when a page does not provide an override (include the @).",
      validation: (Rule) =>
        Rule.custom((value) =>
          !value || /^@[A-Za-z0-9_]{1,15}$/.test(value)
            ? true
            : "Enter a valid Twitter/X handle beginning with @"
        ),
    }),
    defineField({
      name: "rawHeader",
      title: "Raw Head Injection (HTML)",
      type: "code",
      options: {
        language: "html",
        withFilename: false,
        theme: "monokai",
        languageAlternatives: [
          { title: "HTML", value: "html" },
          { title: "JavaScript", value: "javascript" },
        ],
      },
      description:
        "Raw HTML inserted as-is into <head> on every page. Use carefully.",
    }),
    defineField({
      name: "gtmBodyScript",
      title: "GTM Body Script/HTML",
      type: "code",
      options: {
        language: "html",
        withFilename: false,
        theme: "monokai",
        languageAlternatives: [
          { title: "HTML", value: "html" },
          { title: "JavaScript", value: "javascript" },
        ],
      },
      description:
        "Paste the Google Tag Manager <noscript> for the <body> (full <noscript> block)",
    }),
    defineField({
      name: "siteIcon",
      title: "Site Icon",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "searchEngineVisibility",
      title: "Search engine visibility",
      description:
        "This tag is to set Indexing/deindexing the whole website. Site defaults to noindex until 'Index, Follow' is selected.",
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
    }),
    defineField({
      name: "structuredData",
      title: "Structured Data (JSON-LD)",
      type: "code",
      options: {
        language: "json",
        withFilename: false,
        theme: "monokai",
      },
      description:
        "JSON-LD structured data for LocalBusiness schema or other schema types",
    }),
  ],
});

