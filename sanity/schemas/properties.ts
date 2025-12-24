import { defineType } from "sanity";

export default defineType({
  name: "seoAndOtherPages",
  title: "SEO and Other Pages",
  type: "document",
  fields: [
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      description:
        "The URL slug for this page (e.g., 'properties-in-christchurch')",
      options: {
        source: "bannerSection.heading",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "seoSettings",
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
          validation: (Rule) => Rule.required(),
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
          description:
            '<meta name="twitter:card" content="summary_large_image" />',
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
          description:
            "Search engine crawling instructions for following links",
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
        {
          name: "keywords",
          title: "Keywords",
          type: "array",
          of: [{ type: "string" }],
        },
      ],
    },
    {
      name: "bannerSection",
      title: "Banner Section",
      type: "object",
      fields: [
        {
          name: "title",
          title: "Banner Title",
          type: "string",
          description: "The subtitle text (e.g., 'A New Standard of Living')",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "heading",
          title: "Banner Heading",
          type: "string",
          description:
            "The main heading (e.g., 'Properties for Sale in Christchurch')",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "backgroundImage",
          title: "Background Image",
          type: "image",
          options: {
            hotspot: true,
          },
          description:
            "Optional background image. If not provided, default banner image will be used.",
        },
      ],
    },
    {
      name: "boldVisionSection",
      title: "Bold Vision Section",
      type: "object",
      fields: [
        {
          name: "heading",
          title: "Heading",
          type: "string",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "text",
          title: "Text",
          type: "text",
          validation: (Rule) => Rule.required(),
        },
      ],
    },
    {
      name: "propertiesSection",
      title: "Properties Section",
      type: "object",
      fields: [
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description: "The small uppercase heading (e.g., 'Properties')",
          initialValue: "Properties",
        },
        {
          name: "mainHeading",
          title: "Main Heading",
          type: "string",
          description: "The main heading (e.g., 'Explore Our Properties')",
          initialValue: "Explore Our Properties",
        },
      ],
    },
    {
      name: "contactUsSection",
      title: "Contact Us Section",
      type: "object",
      fields: [
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description: "The small uppercase heading (e.g., 'Contact Us')",
          initialValue: "Contact Us",
        },
        {
          name: "heading",
          title: "Main Heading",
          type: "string",
          description: "The main heading text",
          initialValue:
            "Contact us today to schedule a viewing and take the first step towards your dream house.",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "email",
          title: "Email Address",
          type: "string",
          description: "Contact email address",
          initialValue: "paiman@pradevelopments.co.nz",
          validation: (Rule) => Rule.email(),
        },
        {
          name: "phone",
          title: "Phone Number",
          type: "string",
          description: "Contact phone number",
          initialValue: "+64 27 269 6357",
        },
        {
          name: "images",
          title: "Contact Images",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "image",
                  title: "Image",
                  type: "image",
                  options: {
                    hotspot: true,
                  },
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "direction",
                  title: "Direction Label",
                  type: "string",
                  description:
                    "Direction label (e.g., 'EAST', 'WEST', 'NORTH', 'SOUTH')",
                  options: {
                    list: [
                      { title: "East", value: "EAST" },
                      { title: "West", value: "WEST" },
                      { title: "North", value: "NORTH" },
                      { title: "South", value: "SOUTH" },
                    ],
                  },
                  validation: (Rule) => Rule.required(),
                },
              ],
              preview: {
                select: {
                  title: "direction",
                  media: "image",
                },
              },
            },
          ],
          validation: (Rule) => Rule.required().min(1),
        },
      ],
    },
    {
      name: "livingInCCSection",
      title: "Living In Christchurch Section",
      type: "object",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          description: "Toggle to show or hide this section on the page",
          initialValue: true,
        },
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description:
            "The small uppercase heading (e.g., 'LIVING IN CHRISTCHURCH')",
          initialValue: "LIVING IN CHRISTCHURCH",
          hidden: ({ parent }) => parent?.showSection === false,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { showSection?: boolean };
              if (parent?.showSection !== false && !value) {
                return "Small Heading is required";
              }
              return true;
            }),
        },
        {
          name: "mainHeading",
          title: "Main Heading",
          type: "string",
          description: "The main heading text",
          hidden: ({ parent }) => parent?.showSection === false,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { showSection?: boolean };
              if (parent?.showSection !== false && !value) {
                return "Main Heading is required";
              }
              return true;
            }),
        },
        {
          name: "bodyText",
          title: "Body Text",
          type: "array",
          of: [{ type: "block" }],
          description: "The body text content",
          hidden: ({ parent }) => parent?.showSection === false,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { showSection?: boolean };
              if (parent?.showSection !== false && !value) {
                return "Body Text is required";
              }
              return true;
            }),
        },
        {
          name: "displayType",
          title: "Display Type",
          type: "string",
          description: "Choose whether to display an image or a map",
          options: {
            list: [
              { title: "Image", value: "image" },
              { title: "Map (iframe)", value: "map" },
            ],
            layout: "radio",
          },
          initialValue: "image",
          hidden: ({ parent }) => parent?.showSection === false,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { showSection?: boolean };
              if (parent?.showSection !== false && !value) {
                return "Display Type is required";
              }
              return true;
            }),
        },
        {
          name: "image",
          title: "Image",
          type: "image",
          options: {
            hotspot: true,
          },
          description: "Upload an image for this section",
          hidden: ({ parent }) =>
            parent?.showSection === false || parent?.displayType === "map",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as {
                showSection?: boolean;
                displayType?: string;
              };
              if (
                parent?.showSection !== false &&
                parent?.displayType === "image" &&
                !value
              ) {
                return "Image is required when Display Type is Image";
              }
              return true;
            }),
        },
        {
          name: "imageAlt",
          title: "Image Alt Text",
          type: "string",
          description: "Alt text for the image",
          initialValue: "Christchurch landscape",
          hidden: ({ parent }) =>
            parent?.showSection === false || parent?.displayType === "map",
        },
        {
          name: "mapIframeUrl",
          title: "Map Iframe URL or HTML",
          type: "text",
          description:
            "Paste the iframe embed code (full HTML) or just the URL from Google Maps or other map services. The URL will be automatically extracted if you paste the full iframe HTML.",
          hidden: ({ parent }) =>
            parent?.showSection === false || parent?.displayType === "image",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as {
                showSection?: boolean;
                displayType?: string;
              };
              if (
                parent?.showSection !== false &&
                parent?.displayType === "map" &&
                !value
              ) {
                return "Map Iframe URL or HTML is required when Display Type is Map";
              }
              return true;
            }),
        },
      ],
    },
    {
      name: "strengthsSection",
      title: "Our Strengths & Commitments Section",
      type: "object",
      fields: [
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description:
            "The small uppercase heading (e.g., 'Our Strengths & Commitments')",
          initialValue: "Our Strengths & Commitments",
        },
        {
          name: "mainHeading",
          title: "Main Heading",
          type: "string",
          description: "The main heading (e.g., 'What Sets Us Apart')",
          initialValue: "What Sets Us Apart",
        },
        {
          name: "cards",
          title: "Strengths Cards",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Card Title",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "description",
                  title: "Description",
                  type: "text",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "icon",
                  title: "Icon",
                  type: "string",
                  description:
                    "Select an icon for this card. 'default' will use the default icon based on title.",
                  options: {
                    list: [
                      { title: "Default", value: "default" },
                      { title: "Bulb Gear", value: "bulb-gear" },
                      { title: "Custom Knob", value: "custom-knob" },
                      { title: "Document Dollar", value: "document-dollor" },
                      { title: "Download", value: "download" },
                      { title: "Magnify Money", value: "magnify-money" },
                      { title: "Man Bulb", value: "man-bulb" },
                      { title: "Node Chain", value: "node-chain" },
                      { title: "Not Equal", value: "not-equal" },
                      { title: "Paint House", value: "paint-house" },
                      { title: "Stopwatch", value: "stopwatch" },
                      { title: "User", value: "user" },
                    ],
                  },
                  initialValue: "default",
                },
              ],
              preview: {
                select: {
                  title: "title",
                  subtitle: "description",
                },
              },
            },
          ],
          description: "Array of strength/commitment cards to display",
        },
      ],
    },
    {
      name: "whyBuySection",
      title: "Why Buy Section",
      type: "object",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          description: "Toggle to show or hide this section on the page",
          initialValue: true,
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          description:
            "The main heading (e.g., 'Why Buy Properties for Sale in Christchurch')",
          hidden: ({ parent }) => parent?.showSection === false,
        },
        {
          name: "subHeading",
          title: "Sub Heading",
          type: "string",
          description: "Optional sub heading text",
          hidden: ({ parent }) => parent?.showSection === false,
        },
        {
          name: "introText",
          title: "Intro Text",
          type: "array",
          of: [{ type: "block" }],
          description: "Optional introductory text",
          hidden: ({ parent }) => parent?.showSection === false,
        },
        {
          name: "cards",
          title: "Why Buy Cards",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Card Title",
                  type: "string",
                  validation: (Rule) =>
                    Rule.custom((value, context) => {
                      const sectionParent = context.document?.whyBuySection as {
                        showSection?: boolean;
                      } | null;
                      if (
                        sectionParent?.showSection !== false &&
                        !value
                      ) {
                        return "Card Title is required";
                      }
                      return true;
                    }),
                },
                {
                  name: "description",
                  title: "Description",
                  type: "text",
                  validation: (Rule) =>
                    Rule.custom((value, context) => {
                      const sectionParent = context.document?.whyBuySection as {
                        showSection?: boolean;
                      } | null;
                      if (
                        sectionParent?.showSection !== false &&
                        !value
                      ) {
                        return "Description is required";
                      }
                      return true;
                    }),
                },
                {
                  name: "image",
                  title: "Image",
                  type: "image",
                  options: {
                    hotspot: true,
                  },
                  description: "Upload an image for this card",
                  validation: (Rule) =>
                    Rule.custom((value, context) => {
                      const sectionParent = context.document?.whyBuySection as {
                        showSection?: boolean;
                      } | null;
                      if (
                        sectionParent?.showSection !== false &&
                        !value
                      ) {
                        return "Image is required";
                      }
                      return true;
                    }),
                },
                {
                  name: "imageAlt",
                  title: "Image Alt Text",
                  type: "string",
                  description: "Alt text for the image",
                },
              ],
              preview: {
                select: {
                  title: "title",
                  subtitle: "description",
                },
              },
            },
          ],
          description:
            "Optional custom cards. If not provided, default cards will be used.",
          hidden: ({ parent }) => parent?.showSection === false,
        },
      ],
    },
    {
      name: "faqSection",
      title: "FAQ Section",
      type: "object",
      fields: [
        {
          name: "faqType",
          title: "FAQ Type",
          type: "string",
          options: {
            list: [
              { title: "Use Predefined FAQ", value: "predefined" },
              { title: "Custom FAQ", value: "custom" },
            ],
            layout: "radio",
          },
          initialValue: "predefined",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "pageIdentifier",
          title: "FAQ Page Identifier",
          type: "string",
          description:
            "The FAQ page identifier (e.g., 'properties', 'townhouse', 'general', 'off-the-plan', 'new-builds', '2-bedroom', 'investment', 'new-developments') used to fetch FAQ data from faq.json",
          initialValue: "general",
          hidden: ({ parent }) => parent?.faqType !== "predefined",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { faqType?: string };
              if (parent?.faqType === "predefined" && !value) {
                return "FAQ page identifier is required when using predefined FAQ";
              }
              return true;
            }),
        },
        {
          name: "customTitle",
          title: "Custom FAQ Title",
          type: "string",
          description:
            "Custom title for the FAQ section (e.g., 'Frequently Asked Questions')",
          hidden: ({ parent }) => parent?.faqType !== "custom",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { faqType?: string };
              if (parent?.faqType === "custom" && !value) {
                return "Custom FAQ title is required when using custom FAQ";
              }
              return true;
            }),
        },
        {
          name: "customQuestions",
          title: "Custom FAQ Questions",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "id",
                  title: "ID",
                  type: "number",
                  description: "Unique identifier for the question",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "question",
                  title: "Question",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "answer",
                  title: "Answer",
                  type: "text",
                  validation: (Rule) => Rule.required(),
                },
              ],
              preview: {
                select: {
                  title: "question",
                  subtitle: "answer",
                },
              },
            },
          ],
          hidden: ({ parent }) => parent?.faqType !== "custom",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { faqType?: string };
              if (
                parent?.faqType === "custom" &&
                (!value || !Array.isArray(value) || value.length === 0)
              ) {
                return "At least one custom question is required when using custom FAQ";
              }
              return true;
            }),
        },
      ],
    },
    {
      name: "getInTouchSection",
      title: "Get In Touch Section",
      type: "object",
      fields: [
        {
          name: "heading",
          title: "Heading",
          type: "string",
          description:
            "The main heading for the Get In Touch section (supports line breaks with \\n)",
        },
        {
          name: "description",
          title: "Description",
          type: "array",
          of: [{ type: "block" }],
          description: "The description text for the Get In Touch section",
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "bannerSection.heading",
      subtitle: "slug.current",
      media: "livingInCCSection.image",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "Untitled Page",
        subtitle: subtitle ? `/${subtitle}` : "No slug",
      };
    },
  },
});
