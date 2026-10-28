import { defineType } from "sanity";

export default defineType({
  name: "blog",
  title: "Blog Post",
  type: "document",
  description:
    "Blog posts appear on the website in this exact order: 1) Hero (title + image), 2) Intro (excerpt), 3) Content (all blocks below, in list order), 4) Key Benefits, 5) Key Features, 6) Limitations, 7) Tips, 8) Conclusion, 9) Author. Content blocks appear exactly as you order them — drag to reorder.",
  fields: [
    {
      name: "relatedLinks",
      title: "Related pages",
      type: "array",
      of: [{
        type: "reference",
        to: [{ type: "property" }, { type: "blog" }, { type: "seoAndOtherPages" }],
      }],
    },
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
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
        "Intro text shown right after the hero. Also used in listings and previews. Max 300 chars.",
      validation: (Rule) => Rule.max(300),
    },
    {
      name: "useRichTextBody",
      title: "Rich text article body",
      type: "boolean",
      description:
        "Turn ON to edit the main article with the rich text editor (Portable Text). Turn OFF to use the original structured Content blocks (Heading / Paragraph / Image). Only one editor is shown at a time.",
      initialValue: false,
      options: {
        layout: "switch",
      },
    },
    {
      name: "bodyRichText",
      title: "Article body (rich text)",
      type: "array",
      description:
        'Shown when "Rich text article body" is ON. Rich text plus Video, Table, Callout, Divider, Code — use the + menu to insert blocks.',
      hidden: ({ document }) => document?.useRichTextBody !== true,
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Heading 4", value: "h4" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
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
                fields: [
                  {
                    name: "href",
                    title: "URL",
                    type: "url",
                    validation: (Rule) =>
                      Rule.uri({
                        scheme: ["http", "https", "mailto", "tel"],
                        allowRelative: true,
                      }),
                  },
                ],
              },
            ],
          },
        },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              title: "Alt text",
              type: "string",
              description: "Describe the image for accessibility.",
            },
            {
              name: "caption",
              title: "Caption",
              type: "string",
            },
          ],
        },
        { type: "blogBodyVideo" },
        { type: "blogBodyTable" },
        { type: "blogBodyCallout" },
        { type: "blogBodyDivider" },
        { type: "blogBodyCodeBlock" },
      ],
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const doc = context.document as { useRichTextBody?: boolean } | undefined;
          if (!doc?.useRichTextBody) return true;
          if (!value || !Array.isArray(value) || value.length < 1) {
            return "Add at least one block when rich text mode is enabled.";
          }
          return true;
        }),
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      hidden: ({ document }) => document?.useRichTextBody === true,
      description:
        "Main article body. Add headings, paragraphs, and images. Order matters — blocks appear on the website in the exact order shown here. Drag to reorder. This section appears after the intro and before Key Benefits, Key Features, etc.",
      of: [
        {
          name: "contentBlock",
          title: "Content Block",
          type: "object",
          description: "Each block appears on the page in list order. Drag to reorder.",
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
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const doc = context.document as { useRichTextBody?: boolean } | undefined;
          if (doc?.useRichTextBody) return true;
          if (!value || !Array.isArray(value) || value.length < 1) {
            return "Add at least one content block when structured mode is enabled.";
          }
          return true;
        }),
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
      name: "featured",
      title: "Feature this blog",
      type: "boolean",
      description:
        "When enabled, this blog appears in the Featured section at the top of the /blogs page (and is not repeated in the main grid below).",
      initialValue: false,
    },
    {
      name: "isPublished",
      title: "Is Published",
      type: "boolean",
      description: "When disabled, this blog post will be hidden from the website.",
      initialValue: true,
    },
    {
      name: "keyBenefitsSection",
      title: "Why It Matters / Key Benefits",
      type: "object",
      description:
        "Optional. Appears AFTER all Content blocks above. H2 heading + rows with image left, text right. Use for benefits or 'Why it matters'.",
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
      title: "Key Features / Checklist",
      type: "object",
      description:
        "Optional. Appears AFTER Key Benefits. H3 subsections with bullet points. Alternating image/text layout.",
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
      title: "Limitations / Considerations",
      type: "object",
      description:
        "Optional. Appears AFTER Key Features. Accordion-style blocks for pros/cons or things to consider.",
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
                },
                {
                  name: "body",
                  title: "Body Text",
                  type: "text",
                  rows: 4,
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
      title: "How to Get the Most Value / Tips",
      type: "object",
      description:
        "Optional. Appears AFTER Limitations. Card grid with icon, title, description. Use for actionable tips.",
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
                },
                {
                  name: "description",
      title: "Description",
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
      title: "Conclusion",
      type: "object",
      description:
        "Optional. Appears AFTER Tips (always last before Author). Styled green box with heading + summary. Use to wrap up the article.",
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
        },
      ],
    },
    {
      name: "authorBusinessBlock",
      title: "Author / Business Info",
      type: "object",
      description:
        "Optional. Appears AFTER Conclusion. Company name, address, email, phone, services link.",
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
      title: "Related Blog Links",
      type: "array",
      description:
        "Optional. Links to other posts. Shown below Previous/Next navigation.",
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
        },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          validation: (Rule) => Rule.max(160),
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
          type: "string",
          description:
            "Twitter/X handle including the @ (for example, @PRADevelopments)",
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

