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
      name: "category",
      title: "Category",
      type: "string",
      description:
        "Used for the blog landing page filter bar. Filters are UI-only (no separate category pages).",
      options: {
        list: [
          { title: "First‑Home Buyers", value: "first-home-buyers" },
          { title: "Townhouses", value: "townhouses" },
          { title: "Belmont & Perth Locations", value: "belmont-perth-locations" },
          { title: "Off‑the‑Plan", value: "off-the-plan" },
          {
            title: "Investment & Market Insights",
            value: "investment-market-insights",
          },
        ],
      },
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
      name: "keyBenefitsSection",
      title: "Why It Matters / Key Benefits (Section 5)",
      type: "object",
      description:
        "Optional section below the first content block. H2 heading plus rows: image left, text right (optional subheading in yellow + paragraph).",
      fields: [
        {
          name: "title",
          title: "Section Title (H2)",
          type: "string",
          description: "e.g. 'Why It Matters' or 'Key Benefits'",
          initialValue: "Why It Matters",
        },
        {
          name: "items",
          title: "Benefit Rows",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "heading",
                  title: "Subheading (optional)",
                  type: "string",
                  description: "Displayed in yellow, e.g. 'Bedrooms'",
                },
                {
                  name: "text",
                  title: "Paragraph",
                  type: "text",
                  rows: 4,
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "image",
                  title: "Image (optional)",
                  type: "image",
                  options: { hotspot: true },
                  description: "Leave empty to use a placeholder until you add one in Sanity.",
                },
              ],
              preview: {
                select: { heading: "heading", text: "text" },
                prepare({ heading, text }: { heading?: string; text?: string }) {
                  return {
                    title: heading || (text ? `${text.slice(0, 40)}…` : "Benefit row"),
                  };
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "keyFeaturesSection",
      title: "Key Features / Checklist / Examples (Section 6)",
      type: "object",
      description:
        "Optional section with H3 subsections and bullet points. Layout alternates: image left / text right, then text left / image right.",
      fields: [
        {
          name: "title",
          title: "Section Title (H2)",
          type: "string",
          description: "e.g. 'Key Features' or 'Checklist / Examples'",
          initialValue: "Key Features",
        },
        {
          name: "items",
          title: "Feature Blocks",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "heading",
                  title: "Subheading (H3)",
                  type: "string",
                  description: "e.g. 'Rooftop Pool Club', 'Fitness Center', 'Bedroom Design'",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "points",
                  title: "Bullet Points / Checklist",
                  type: "array",
                  of: [{ type: "string" }],
                  description: "Clear points listed under the H3 (e.g. Spacious Layout, Natural Light & Windows).",
                },
                {
                  name: "description",
                  title: "Description (optional)",
                  type: "text",
                  rows: 3,
                  description: "Short paragraph if you prefer prose instead of or in addition to bullet points.",
                },
                {
                  name: "image",
                  title: "Image (optional)",
                  type: "image",
                  options: { hotspot: true },
                  description: "Leave empty to use a placeholder until you add one in Sanity.",
                },
              ],
              preview: {
                select: { heading: "heading" },
                prepare({ heading }: { heading?: string }) {
                  return { title: heading || "Feature block" };
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "limitationsSection",
      title: "Limitations / Considerations (Section 7)",
      type: "object",
      description:
        "Optional section for pros-and-cons: H2, intro sentence, then accordion-style consideration blocks (title + body + optional icon).",
      fields: [
        {
          name: "title",
          title: "Section Title (H2)",
          type: "string",
          description: "e.g. 'Considerations Before You Decide' or 'Limitations of…'",
          initialValue: "Considerations Before You Decide",
        },
        {
          name: "intro",
          title: "Introductory Sentence",
          type: "text",
          rows: 2,
          description: "Sets the tone for the limitations (e.g. 'While X may sound like the best idea, it does have some pitfalls:').",
        },
        {
          name: "items",
          title: "Consideration Blocks",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Block Title (H3)",
                  type: "string",
                  description: "e.g. 'Inspections Are Not Foolproof', 'Who might not need it'",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "body",
                  title: "Body Text",
                  type: "text",
                  rows: 4,
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "icon",
                  title: "Icon",
                  type: "string",
                  options: {
                    list: [
                      { title: "Warning", value: "warning" },
                      { title: "Wrench / Gear", value: "wrench" },
                      { title: "Info", value: "info" },
                      { title: "None", value: "none" },
                    ],
                    layout: "radio",
                  },
                  initialValue: "warning",
                },
              ],
              preview: {
                select: { title: "title" },
                prepare({ title }: { title?: string }) {
                  return { title: title || "Consideration" };
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "tipsSection",
      title: "How to Get the Most Value / Tips (Section 8)",
      type: "object",
      description:
        "Optional section with actionable tips in a card grid: H2 heading, then cards with icon, title, and description (same style as Why Choose Us).",
      fields: [
        {
          name: "title",
          title: "Section Title (H2)",
          type: "string",
          description: "e.g. 'Tips to Maximize Your Design' or 'How to Get the Most Value'",
          initialValue: "Tips to Maximize Your Design",
        },
        {
          name: "items",
          title: "Tip Cards",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Tip Title",
                  type: "string",
                  description: "e.g. 'Tip 1', 'Local Expertise', 'Premium Finishes'",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "description",
                  title: "Description",
                  type: "text",
                  rows: 4,
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "icon",
                  title: "Icon (optional)",
                  type: "image",
                  options: { hotspot: false },
                  description:
                    "Leave empty to use default icons (1–6) from Why Choose Us. Add a custom image to override.",
                },
              ],
              preview: {
                select: { title: "title" },
                prepare({ title }: { title?: string }) {
                  return { title: title || "Tip" };
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "conclusionSection",
      title: "Conclusion (Section 9)",
      type: "object",
      description:
        "Optional wrap-up block: heading and summarizing paragraph in a distinct green-accent box.",
      fields: [
        {
          name: "title",
          title: "Heading",
          type: "string",
          description: "e.g. 'Conclusion'",
          initialValue: "Conclusion",
        },
        {
          name: "body",
          title: "Conclusion Text",
          type: "text",
          rows: 4,
          description:
            "Wrap up the topic and confirm your key message (e.g. Yes — a well-planned layout is worth the investment.).",
          validation: (Rule) => Rule.required(),
        },
      ],
    },
    {
      name: "authorBusinessBlock",
      title: "Author / Business Info Block (Section 10)",
      type: "object",
      description:
        "Optional block at the bottom: company name, address, email, phone, and quick link to services.",
      fields: [
        {
          name: "companyName",
          title: "Company Name",
          type: "string",
        },
        {
          name: "address",
          title: "Address",
          type: "text",
          rows: 2,
        },
        {
          name: "email",
          title: "Email",
          type: "string",
        },
        {
          name: "phone",
          title: "Phone",
          type: "string",
        },
        {
          name: "servicesLinkUrl",
          title: "Quick Link to Services (URL)",
          type: "url",
          description: "e.g. /properties or /contact-us",
        },
        {
          name: "servicesLinkLabel",
          title: "Quick Link Label",
          type: "string",
          description: "e.g. 'View Our Projects', 'Contact Us'",
          hidden: ({ parent }) => !parent?.servicesLinkUrl,
        },
      ],
    },
    {
      name: "relatedBlogLinks",
      title: "Related Blog Links (Section 11)",
      type: "array",
      description:
        "Optional list of links to other relevant posts. Shown as a vertical list below Previous/Next.",
      of: [{ type: "reference", to: [{ type: "blog" }] }],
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


