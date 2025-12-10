import { defineType } from "sanity";

export default defineType({
  name: "blog",
  title: "Blog Post",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
    },
    {
      name: "mainImage",
      title: "Main Image",
      type: "image",
      options: {
        hotspot: true,
      },
      // Note: Made optional to allow seeding, but should be added for published blogs
    },
    {
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      description:
        "Short summary of the blog post. This is shown in listings and previews.",
      validation: (Rule) => Rule.max(300),
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [
        {
          name: "contentBlock",
          title: "Content Block",
          type: "object",
          fields: [
            {
              name: "type",
              title: "Block Type",
              type: "string",
              options: {
                list: [
                  { title: "Heading", value: "heading" },
                  { title: "Paragraph", value: "paragraph" },
                  { title: "Image", value: "image" },
                ],
                layout: "radio",
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: "level",
              title: "Heading Level",
              type: "number",
              options: {
                list: [
                  { title: "H1", value: 1 },
                  { title: "H2", value: 2 },
                  { title: "H3", value: 3 },
                ],
              },
              hidden: ({ parent }) => parent?.type !== "heading",
            },
            {
              name: "text",
              title: "Text",
              type: "text",
              rows: 4,
              hidden: ({ parent }) =>
                parent?.type !== "heading" && parent?.type !== "paragraph",
            },
            {
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true,
              },
              hidden: ({ parent }) => parent?.type !== "image",
            },
            {
              name: "alt",
              title: "Alt Text",
              type: "string",
              description: "Alt text for the image",
              hidden: ({ parent }) => parent?.type !== "image",
            },
            {
              name: "caption",
              title: "Caption",
              type: "string",
              hidden: ({ parent }) => parent?.type !== "image",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: "seo",
      title: "SEO Settings",
      type: "object",
      fields: [
        {
          name: "metaTitle",
          title: "Meta Title",
          type: "string",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          validation: (Rule) => Rule.required().max(160),
        },
        {
          name: "canonicalUrl",
          title: "Canonical URL",
          type: "url",
        },
        {
          name: "ogTitle",
          title: "Open Graph Title",
          type: "string",
        },
        {
          name: "ogDescription",
          title: "Open Graph Description",
          type: "text",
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
          name: "ogImageAltText",
          title: "Alt Text",
          description: "Alt text for Open Graph Image",
          type: "string",
        },
        {
          name: "twitterCardType",
          title: "Twitter Card Type",
          description: '<meta name="twitter:card" content="summary_large_image" />',
          type: "string",
          options: {
            list: [
              { title: "Summary Large Image", value: "summary_large_image" },
              { title: "Summary", value: "summary" },
              { title: "App", value: "app" },
              { title: "Player", value: "player" },
            ],
          },
        },
        {
          name: "twitterSite",
          title: "Twitter Site",
          type: "url",
        },
        {
          name: "twitterCreator",
          title: "Twitter Creator",
          type: "string",
        },
        {
          name: "robotsIndex",
          title: "Robots Meta (Search engine crawling instructions) - Index",
          description: "Search engine crawling instructions for indexing",
          type: "string",
          options: {
            list: [
              { title: "Index", value: "index" },
              { title: "No Index", value: "noindex" },
            ],
          },
        },
        {
          name: "robotsFollow",
          title: "Robots Meta (Search engine crawling instructions) - Follow",
          description: "Search engine crawling instructions for following links",
          type: "string",
          options: {
            list: [
              { title: "Follow", value: "follow" },
              { title: "No Follow", value: "nofollow" },
            ],
          },
        },
        {
          name: "structuredData",
          title: "Structured Data (Schema) Script",
          description: "JSON-LD structured data schema script",
          type: "text",
          rows: 15,
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      publishedAt: "publishedAt",
    },
    prepare(selection) {
      const { title, media, publishedAt } = selection as {
        title: string;
        media: any;
        publishedAt?: string;
      };

      return {
        title,
        media,
        subtitle: publishedAt
          ? new Date(publishedAt).toLocaleDateString()
          : "Draft",
      };
    },
  },
});


