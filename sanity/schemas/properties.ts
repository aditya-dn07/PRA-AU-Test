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
      name: "pageVariant",
      title: "Page Structure",
      type: "string",
      description:
        "Developer pages (e.g. perth-townhouse-developers) use the developer structure without 'Homeowners and Investors Table'. For-sale pages use the full structure.",
      options: {
        list: [
          {
            title: "For Sale (townhouses/properties for sale)",
            value: "forSale",
          },
          {
            title: "Developer (townhouse/home developers)",
            value: "developer",
          },
        ],
        layout: "radio",
      },
      initialValue: "forSale",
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
        {
          name: "subheading",
          title: "Subheading",
          type: "text",
          description:
            "Optional subheading below the main heading (e.g. for developer hero).",
        },
        {
          name: "trustSignals",
          title: "Trust Signals",
          type: "array",
          of: [{ type: "string" }],
          description:
            "Optional list of trust signals shown with checkmarks (e.g. Fixed‑Price Contracts, Australian‑Standard Warranties).",
        },
        {
          name: "breadcrumbLabel",
          title: "Breadcrumb Label",
          type: "string",
          description:
            "Optional. Shown as 'Home • {Breadcrumb Label}' at bottom of hero. If empty, breadcrumb is hidden.",
        },
      ],
    },
    {
      name: "quickAnswerSection",
      title: "Quick Answer / AI Summary Section",
      type: "object",
      description:
        "Optional section below the hero (e.g. for developer pages). Styled like Bold Vision.",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description: "Uppercase label on the left (e.g. QUICK ANSWER)",
          initialValue: "QUICK ANSWER",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          description: "Main heading for the section",
        },
        {
          name: "text",
          title: "Text",
          type: "text",
          description: "Body paragraph (AI summary / quick answer)",
        },
      ],
    },
    {
      name: "whyTownhousesSection",
      title: "Why Townhouses Section (Developer pages only)",
      type: "object",
      description:
        "Section below Quick Answer on developer pages. Left: heading + intro; right: benefits list.",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          description: "Uppercase label (e.g. WHY TOWNHOUSES)",
          initialValue: "WHY TOWNHOUSES",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          description: "Main section heading",
        },
        {
          name: "bodyText",
          title: "Intro Paragraph",
          type: "text",
          description: "Paragraph below the heading",
        },
        {
          name: "benefitsLabel",
          title: "Benefits List Label",
          type: "string",
          initialValue: "Benefits of Perth Townhouses:",
        },
        {
          name: "benefits",
          title: "Benefits",
          type: "array",
          of: [{ type: "string" }],
          description: "List of benefit items",
        },
        {
          name: "closingText",
          title: "Closing Paragraph",
          type: "text",
          description: "Optional paragraph after intro (e.g. As experienced townhouse developers...)",
        },
      ],
    },
    {
      name: "buildingFeaturesSection",
      title: "Building Features Section (Developer pages only)",
      type: "object",
      description: "Section with 3 feature cards (images + text).",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "sectionTitle",
          title: "Section Title (Left Label)",
          type: "string",
          initialValue: "BUILDING FEATURES",
        },
        {
          name: "heading",
          title: "Main Heading (Right Side)",
          type: "string",
          description: "Large heading text",
        },
        {
          name: "features",
          title: "Features",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "image",
                  title: "Image",
                  type: "image",
                  options: { hotspot: true },
                },
                {
                  name: "title",
                  title: "Title",
                  type: "string",
                },
                {
                  name: "description",
                  title: "Description",
                  type: "text",
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(3),
        },
      ],
    },
    {
      name: "currentTownhouseDevelopmentsSection",
      title: "Current Townhouse Developments (Developer pages only)",
      type: "object",
      description:
        "Section header above the property cards. Uses the same property cards as 'Explore Our Properties'.",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "smallHeading",
          title: "Small Heading",
          type: "string",
          initialValue: "CURRENT TOWNHOUSE DEVELOPMENTS IN PERTH",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          initialValue: "Our Townhouse Projects",
        },
        {
          name: "bodyText",
          title: "Body Text",
          type: "text",
          description: "Intro paragraph below the heading",
        },
      ],
    },
    {
      name: "boldVisionSection",
      title: "Bold Vision Section",
      type: "object",
      description: "Hidden on developer pages (they use Quick Answer + Why Townhouses instead).",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
            "Contact us today to book a visit and take the first step towards discovering your perfect house.",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "email",
          title: "Email Address",
          type: "string",
          description: "Contact email address",
          initialValue: "paiman@pradevelopments.com.au",
          validation: (Rule) => Rule.email(),
        },
        {
          name: "phone",
          title: "Phone Number",
          type: "string",
          description: "Contact phone number",
          initialValue: "+61 424 715 722",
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
      name: "homeownersInvestorsSection",
      title: "Townhouses for Homeowners and Investors (Developer pages only)",
      type: "object",
      description:
        "Two-tile section: left and right content divided by a vertical line.",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "leftHeading",
          title: "Left – Main Heading",
          type: "string",
          initialValue: "Townhouses for Homeowners and Investors",
        },
        {
          name: "leftSubheading",
          title: "Left – Subheading (H2)",
          type: "string",
          initialValue: "Suitable for living or investing",
        },
        {
          name: "leftBody",
          title: "Left – Body Copy",
          type: "text",
          description: "110–130 words recommended",
        },
        {
          name: "rightHeading",
          title: "Right – Main Heading",
          type: "string",
        },
        {
          name: "rightSubheading",
          title: "Right – Subheading (H2)",
          type: "string",
        },
        {
          name: "rightBody",
          title: "Right – Body Copy",
          type: "text",
        },
      ],
    },
    {
      name: "offPlanConfidenceSection",
      title: "Off-the-Plan Confidence (Developer pages only)",
      type: "object",
      description:
        "Image left, copy right: objection-handling section for off-the-plan townhouse buying.",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "smallHeading",
          title: "Small Heading (Label)",
          type: "string",
          initialValue: "OFF‑THE‑PLAN CONFIDENCE (OBJECTION HANDLING)",
        },
        {
          name: "heading",
          title: "Main Heading",
          type: "string",
          initialValue:
            "Buying an Off‑the‑Plan Townhouse in Perth — With Confidence",
        },
        {
          name: "bodyText",
          title: "Body Text",
          type: "text",
        },
        {
          name: "listTitle",
          title: "List Title",
          type: "string",
          initialValue: "How We Reduce Risk:",
        },
        {
          name: "listItems",
          title: "List Items",
          type: "array",
          of: [{ type: "string" }],
          description: "Bullet points (e.g. Fixed‑price contracts, Clear construction timelines)",
        },
        {
          name: "ctaLabel",
          title: "CTA Label",
          type: "string",
          initialValue: "INQUIRE NOW",
        },
        {
          name: "ctaUrl",
          title: "CTA URL",
          type: "string",
          initialValue: "/contact-us",
        },
        {
          name: "image",
          title: "Left Image",
          type: "image",
          options: { hotspot: true },
          description: "Building / development image for left column",
        },
        {
          name: "imageAlt",
          title: "Image Alt Text",
          type: "string",
        },
      ],
    },
    {
      name: "buyingProcessSection",
      title: "Process / Buying Process (Developer pages only)",
      type: "object",
      description:
        "3-step buying process section. Uses same layout as How We Work.",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "sectionLabel",
          title: "Section Label",
          type: "string",
          initialValue: "PROCESS (CONVERSION SECTION)",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          initialValue: "Our Simple Buying Process",
        },
        {
          name: "steps",
          title: "Steps",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "title", title: "Title", type: "string" },
                {
                  name: "description",
                  title: "Description",
                  type: "text",
                },
              ],
              preview: {
                select: { title: "title" },
                prepare: ({ title }) => ({ title: title || "Step" }),
              },
            },
          ],
          validation: (Rule) => Rule.max(3),
        },
      ],
    },
    {
      name: "finalCtaSection",
      title: "Final CTA (Developer pages only)",
      type: "object",
      description:
        "Last section before footer: heading, body, two CTA buttons.",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "showSection",
          title: "Show Section",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          initialValue:
            "Looking for Trusted Townhouse Developers in Perth?",
        },
        {
          name: "content",
          title: "Content",
          type: "text",
          initialValue:
            "Explore our current townhouse developments or speak with our team today to understand your best options in Belmont and surrounding Perth suburbs.",
        },
        {
          name: "primaryCtaText",
          title: "Primary CTA Text",
          type: "string",
          initialValue: "👉 View Available Townhouses",
        },
        {
          name: "primaryCtaLink",
          title: "Primary CTA Link",
          type: "string",
          initialValue: "#properties-section",
          description: "Use #properties-section to scroll to properties on page, or /properties for properties page",
        },
        {
          name: "secondaryCtaText",
          title: "Secondary CTA Text",
          type: "string",
          initialValue: "👉 Contact PRA Developments",
        },
        {
          name: "secondaryCtaLink",
          title: "Secondary CTA Link",
          type: "string",
          initialValue: "/contact-us",
        },
      ],
    },
    {
      name: "livingInCCSection",
      title: "Living In Christchurch Section",
      type: "object",
      description: "Not used on developer pages (they use FAQ + Final CTA before footer).",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
      description: "Not used on developer pages.",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
      description: "Not used on developer pages.",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
      description: "Not used on developer pages (they use Final CTA before footer).",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
