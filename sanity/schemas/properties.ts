import { defineType } from "sanity";

export default defineType({
  name: "seoAndOtherPages",
  title: "SEO and Other Pages",
  type: "document",
  // Temporarily disable strict validation to unblock publishing on developer pages
  validation: false as any,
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
      name: "slug",
      title: "Slug",
      type: "slug",
      description:
        "The URL slug for this page (e.g., 'properties-in-christchurch')",
      options: {
        source: "bannerSection.heading",
        maxLength: 96,
      },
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
                  },
        {
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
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
          title: "Banner Subtitle (small text)",
          type: "string",
          description:
            "Small text above the main heading (e.g., 'The PRA Standard'). Shown in smaller font.",
                  },
        {
          name: "heading",
          title: "Banner Heading (H1, large text)",
          type: "string",
          description:
            "Main page title in large font (e.g., 'Perth Townhouse Developers', 'Apartment Developers Perth')",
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
        "Optional section below the hero for both developer and sales pages. Styled like Bold Vision.",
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
          description: "List of benefit items. Use up to 6 items.",
          validation: (Rule) => Rule.max(6),
        },
        {
          name: "closingText",
          title: "Closing Paragraph",
          type: "text",
          description: "Optional paragraph after intro (e.g. As experienced townhouse developers...)",
        },
        {
          name: "ctaLabel",
          title: "CTA Button Label",
          type: "string",
          description: "Button text (e.g. Explore Residences)",
          initialValue: "EXPLORE RESIDENCES",
        },
        {
          name: "ctaUrl",
          title: "CTA Button URL",
          type: "string",
          description: "Page path or full URL the button links to (e.g. /properties)",
          initialValue: "/properties",
        },
      ],
    },
    {
      name: "whyTownhousesPopularitySection",
      title: "Why Townhouses Growing in Popularity (Sales pages only)",
      type: "object",
      description:
        "Two-column section: left = sub-heading, title, intro, CTA; right = benefits list. Shown on for-sale pages (e.g. perth-1-bedroom-properties).",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
          description: "Main section heading (e.g. Why Townhouses Are Growing in Popularity in Perth)",
                  },
        {
          name: "bodyText",
          title: "Intro Paragraph",
          type: "text",
          description: "Paragraph below the heading (e.g. Demand for Perth townhouses for sale...)",
        },
        {
          name: "benefits",
          title: "Benefits / Bullet Points",
          type: "array",
          of: [{ type: "string" }],
          description: "List of reasons (shown in right column). Use up to 6 items.",
          validation: (Rule) => Rule.max(6),
        },
        {
          name: "closingText",
          title: "Closing Paragraph",
          type: "text",
          description: "Optional closing sentence (e.g. With rising Perth property demand...)",
        },
        {
          name: "ctaLabel",
          title: "CTA Button Label",
          type: "string",
          description: "Button text (e.g. Explore Residences)",
          initialValue: "EXPLORE RESIDENCES",
        },
        {
          name: "ctaUrl",
          title: "CTA Button URL",
          type: "string",
          description: "Page path or full URL the button links to (e.g. /properties)",
          initialValue: "/properties",
        },
      ],
    },
    {
      name: "typesOfTownhousesSection",
      title: "Types of Townhouses Section (Sales pages only)",
      type: "object",
      description:
        "Two-column section: left = image; right = label, heading, intro, H3 subsections (title + description), CTA. Matches Award-winning design layout.",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
          description: "Uppercase label above main heading (e.g. TYPES)",
          initialValue: "TYPES",
        },
        {
          name: "heading",
          title: "Main Heading",
          type: "string",
          description: "Section title (e.g. Types of Townhouses Available in Perth)",
                  },
        {
          name: "bodyText",
          title: "Intro Paragraph",
          type: "text",
          description: "Optional paragraph below the main heading",
        },
        {
          name: "image",
          title: "Left Column Image",
          type: "image",
          options: { hotspot: true },
          description: "Image shown on the left (e.g. townhouse building)",
        },
        {
          name: "items",
          title: "Townhouse Types (H3 subsections)",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Subheading (H3)",
                  type: "string",
                  description: "e.g. Off-the-Plan Townhouses",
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
                  description: "e.g. Benefits, risks, and suitability.",
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(6),
        },
        {
          name: "ctaLabel",
          title: "CTA Label",
          type: "string",
          initialValue: "Contact Us",
        },
        {
          name: "ctaUrl",
          title: "CTA URL",
          type: "string",
          initialValue: "/contact-us",
        },
      ],
    },
    {
      name: "whyBuyReadyMadeSection",
      title: "Why Buy Ready-Made Section (Sales pages only)",
      type: "object",
      description:
        "Same layout as Building Features: label, main heading, then feature cards (image + title + description). Replaces generic benefits for ready-made townhouses.",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
          description: "Uppercase label above main heading (e.g. WHY READY-MADE)",
          initialValue: "WHY READY-MADE",
        },
        {
          name: "heading",
          title: "Main Heading",
          type: "string",
          description: "e.g. Why Buy a Ready-Made Townhouse?",
                  },
        {
          name: "bodyText",
          title: "Intro Paragraph",
          type: "text",
          description: "Optional paragraph below the heading, before the feature cards",
          rows: 3,
        },
        {
          name: "features",
          title: "Benefits / Features",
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
              ],
            },
          ],
          validation: (Rule) => Rule.max(6),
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
          name: "subtitle",
          title: "Subtitle",
          type: "text",
          description: "Optional subtitle or short paragraph below the main heading",
          rows: 2,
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
              ],
            },
          ],
          validation: (Rule) => Rule.max(6),
        },
      ],
    },
    {
      name: "townhousesForYouSection",
      title: "Townhouses For You Section (Sales pages only)",
      type: "object",
      description:
        "Curated property cards linking to their property pages. Uses existing project card style.",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
          description: "Uppercase label above main heading (e.g. TOWNHOUSES FOR YOU)",
          initialValue: "TOWNHOUSES FOR YOU",
        },
        {
          name: "heading",
          title: "Main Heading",
          type: "string",
          description: "e.g. Townhouses For You",
          initialValue: "Townhouses For You",
        },
        {
          name: "propertyRefs",
          title: "Properties",
          type: "array",
          description: "Select properties to show. Cards link to each property page.",
          of: [
            {
              type: "reference",
              to: [{ type: "property" }],
            },
          ],
        },
      ],
    },
    {
      name: "townhousesIdealForSection",
      title: "Who Are These Townhouses Ideal For? (Sales pages only)",
      type: "object",
      description:
        "Same layout as Our Strengths: label, main heading, intro text, then cards (icon + title + description).",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
          description: "Uppercase label (e.g. WHO THEY'RE FOR)",
          initialValue: "WHO THEY'RE FOR",
        },
        {
          name: "mainHeading",
          title: "Main Heading",
          type: "string",
          description: "e.g. Who Are These Townhouses Ideal For?",
                  },
        {
          name: "bodyText",
          title: "Intro Text",
          type: "text",
          description: "Optional intro (e.g. Our Perth townhouses are ideal for:)",
        },
        {
          name: "cards",
          title: "Cards",
          type: "array",
          description: "Use up to 6 cards. Add 6 for best layout.",
          validation: (Rule) => Rule.max(6),
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Card Title",
                  type: "string",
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
                  description: "Short description for the card.",
                },
                {
                  name: "icon",
                  title: "Icon",
                  type: "string",
                  options: {
                    list: [
                      { title: "Default", value: "default" },
                      { title: "User", value: "user" },
                      { title: "Paint House", value: "paint-house" },
                      { title: "Not Equal", value: "not-equal" },
                      { title: "Document Dollar", value: "document-dollor" },
                      { title: "Magnify Money", value: "magnify-money" },
                      { title: "Man Bulb", value: "man-bulb" },
                      { title: "Stopwatch", value: "stopwatch" },
                      { title: "Bulb Gear", value: "bulb-gear" },
                      { title: "Custom Knob", value: "custom-knob" },
                      { title: "Download", value: "download" },
                      { title: "Node Chain", value: "node-chain" },
                    ],
                  },
                  initialValue: "default",
                },
              ],
            },
          ],
        },
        {
          name: "ctaLabel",
          title: "CTA Button Text",
          type: "string",
          description: "Text for the CTA button (e.g. Contact Us)",
          initialValue: "Contact Us",
        },
        {
          name: "ctaUrl",
          title: "CTA Button Link",
          type: "string",
          description: "URL for the CTA button (e.g. /contact-us)",
          initialValue: "/contact-us",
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
                  },
        {
          name: "text",
          title: "Text",
          type: "text",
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
          initialValue: "Contact us to book a visit.",
                  },
        {
          name: "email",
          title: "Email Address",
          type: "string",
          description: "Contact email address",
          initialValue: "paiman@pradevelopments.com.au",
          validation: (Rule) => Rule.optional().email(),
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
          description:
            "Optional. Leave empty to use global images from Contact Us Carousel (Sales & Developer Pages).",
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
      name: "standardInclusionsSection",
      title: "Standard Inclusions Section (Developer pages only)",
      type: "object",
      description:
        "Override Standard Inclusions content and images for this developer page. Leave empty to use the global Home Page → Standard Inclusions.",
      hidden: ({ document }) => document?.pageVariant !== "developer",
      fields: [
        {
          name: "sectionLabel",
          title: "Section Label",
          type: "string",
          description:
            "Small uppercase label above the heading (e.g. STANDARD INCLUSIONS)",
          initialValue: "STANDARD INCLUSIONS",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          description: "e.g. What's Included in Every Home",
          initialValue: "What's Included in Every Home",
        },
        {
          name: "bullets",
          title: "Bullet Points",
          type: "array",
          of: [{ type: "string" }],
          description: "Leave empty to use global bullets",
        },
        {
          name: "ctaText",
          title: "CTA Button Text",
          type: "string",
          initialValue: "Download Full Inclusions List",
        },
        {
          name: "ctaLink",
          title: "CTA Button Link (URL)",
          type: "string",
          description: "e.g. /inclusions-list or full URL to PDF",
          initialValue: "/inclusions-list",
        },
        {
          name: "rightSideImages",
          title: "Right Side Images",
          type: "array",
          of: [{ type: "image", options: { hotspot: true } }],
          description:
            "Images shown on the right. Add up to 6. Leave empty to use global images.",
          validation: (Rule) => Rule.max(6),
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
          initialValue: "OFF‑THE‑PLAN CONFIDENCE",
        },
        {
          name: "heading",
          title: "Main Heading",
          type: "string",
          initialValue:
            "Buying an Off-the-Plan Townhouse in Perth With Confidence",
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
          initialValue: "Contact Us",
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
          initialValue: "PROCESS",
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
      name: "howWeWorkSection",
      title: "How We Work Section (Sales pages only)",
      type: "object",
      description:
        "4-step process section. Same layout as How We Work (label, heading, numbered steps).",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
          description: "Uppercase label (e.g. HOW WE WORK)",
          initialValue: "HOW WE WORK",
        },
        {
          name: "heading",
          title: "Heading",
          type: "string",
          description: "Main section heading",
          initialValue: "How We Work",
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
              ],
              preview: {
                select: { title: "title" },
                prepare: ({ title }) => ({ title: title || "Step" }),
              },
            },
          ],
          validation: (Rule) => Rule.max(6),
        },
      ],
    },
    {
      name: "whatMakesPRADifferentSection",
      title: "What Makes PRA Different Section (Sales pages only)",
      type: "object",
      description:
        "Same layout as What Sets Us Apart: label, main heading, intro, then cards (icon + title + description). 6 cards in 2x3 grid.",
      hidden: ({ document }) => document?.pageVariant === "developer",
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
          description: "Uppercase label (e.g. BUILDING DREAMS, ONE HOME AT A TIME)",
          initialValue: "BUILDING DREAMS, ONE HOME AT A TIME",
        },
        {
          name: "mainHeading",
          title: "Main Heading",
          type: "string",
          description: "e.g. What Makes PRA Townhouse Developments Different?",
                  },
        {
          name: "bodyText",
          title: "Intro Text",
          type: "text",
          description: "Paragraph below main heading",
        },
        {
          name: "cards",
          title: "Cards",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "title",
                  title: "Card Title",
                  type: "string",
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
                  title: "Icon",
                  type: "string",
                  options: {
                    list: [
                      { title: "Default", value: "default" },
                      { title: "User", value: "user" },
                      { title: "Paint House", value: "paint-house" },
                      { title: "Not Equal", value: "not-equal" },
                      { title: "Document Dollar", value: "document-dollor" },
                      { title: "Magnify Money", value: "magnify-money" },
                      { title: "Man Bulb", value: "man-bulb" },
                      { title: "Stopwatch", value: "stopwatch" },
                      { title: "Bulb Gear", value: "bulb-gear" },
                      { title: "Custom Knob", value: "custom-knob" },
                      { title: "Download", value: "download" },
                      { title: "Node Chain", value: "node-chain" },
                    ],
                  },
                  initialValue: "default",
                },
              ],
            },
          ],
          validation: (Rule) => Rule.max(6),
        },
        {
          name: "ctaLabel",
          title: "CTA Button Text",
          type: "string",
          description: "Text for the CTA button (e.g. Contact Us)",
          initialValue: "Contact Us",
        },
        {
          name: "ctaUrl",
          title: "CTA Button Link",
          type: "string",
          description: "URL for the CTA button (e.g. /contact-us)",
          initialValue: "/contact-us",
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
          initialValue: "Contact Us",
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
      title: "Living In Perth Section",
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
            "The small uppercase heading (e.g., 'LIVING IN PERTH')",
          initialValue: "LIVING IN PERTH",
          hidden: ({ parent }) => parent?.showSection === false,
          validation: (Rule) =>
            Rule.custom((value, context) => {
              if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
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
              if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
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
              if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
              const parent = context.parent as { showSection?: boolean };
              if (parent?.showSection !== false && !value) {
                return "Body Text is required";
              }
              return true;
            }),
        },
        {
          name: "listItems",
          title: "List Items",
          type: "array",
          of: [{ type: "string" }],
          description:
            "Optional bullet points (e.g. Coastal charm, Excellent schools). Shown after body text.",
          hidden: ({ parent }) => parent?.showSection === false,
        },
        {
          name: "closingText",
          title: "Closing Text",
          type: "text",
          description: "Optional closing paragraph after the list items.",
          hidden: ({ parent }) => parent?.showSection === false,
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
              if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
              const parent = context.parent as { showSection?: boolean };
              if (parent?.showSection !== false && !value) {
                return "Display Type is required";
              }
              return true;
            }),
        },
        {
          name: "image",
          title: "Image (top)",
          type: "image",
          options: {
            hotspot: true,
          },
          description: "First image (top) - shown stacked above image 2",
          hidden: ({ parent }) =>
            parent?.showSection === false || parent?.displayType === "map",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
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
          name: "image2",
          title: "Image 2 (bottom)",
          type: "image",
          options: {
            hotspot: true,
          },
          description:
            "Second image (bottom). When empty, the top image is repeated.",
          hidden: ({ parent }) =>
            parent?.showSection === false || parent?.displayType === "map",
        },
        {
          name: "imageAlt",
          title: "Image Alt Text",
          type: "string",
          description: "Alt text for the image",
          initialValue: "Perth landscape",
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
              if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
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
        {
          name: "ctaLabel",
          title: "CTA Button Text",
          type: "string",
          description: "Text for the Contact CTA button below the content (e.g. Contact Us)",
          initialValue: "Contact Us",
          hidden: ({ parent }) => parent?.showSection === false,
        },
        {
          name: "ctaUrl",
          title: "CTA Button Link",
          type: "string",
          description: "URL for the CTA button (e.g. /contact-us)",
          initialValue: "/contact-us",
          hidden: ({ parent }) => parent?.showSection === false,
        },
      ],
    },
    /* What Sets Us Apart section - removed from all developer pages
    {
      name: "strengthsSection",
      title: "What Sets Us Apart (Developer pages only)",
      type: "object",
      description:
        "Same layout as What Sets Us Apart: 6 cards in 2x3 grid. Shown on developer pages.",
      hidden: ({ document }) => document?.pageVariant === "forSale",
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
          description: "Use up to 6 cards. Add 6 for best layout.",
          validation: (Rule) => Rule.max(6),
        },
        {
          name: "ctaLabel",
          title: "CTA Button Text",
          type: "string",
          description: "Text for the CTA button (e.g. Contact Us)",
          initialValue: "Contact Us",
        },
        {
          name: "ctaUrl",
          title: "CTA Button Link",
          type: "string",
          description: "URL for the CTA button (e.g. /contact-us)",
          initialValue: "/contact-us",
        },
      ],
    },
    */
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
            "The main heading (e.g., 'Why Buy Properties for Sale in Perth')",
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
                      if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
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
                  validation: (Rule) =>
                    Rule.custom((value, context) => {
                      if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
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
                      if ((context.document as { pageVariant?: string })?.pageVariant === "developer") return true;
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
                                  },
                {
                  name: "question",
                  title: "Question",
                  type: "string",
                                  },
                {
                  name: "answer",
                  title: "Answer",
                  type: "text",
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
