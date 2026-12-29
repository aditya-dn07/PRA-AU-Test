import { defineType } from "sanity";

export default defineType({
  name: "property",
  title: "Property",
  type: "document",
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
        "The URL slug for this property page (auto-generated from title)",
      options: {
        source: "title",
        maxLength: 96,
      },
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
          description:
            '<meta name="twitter:card" content="summary_large_image" />',
          type: "string",
          options: {
            list: [
              {
                title: "Summary Large Image",
                value: "summary_large_image",
              },
              {
                title: "Summary",
                value: "summary",
              },
              {
                title: "App",
                value: "app",
              },
              {
                title: "Player",
                value: "player",
              },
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
              {
                title: "Index",
                value: "index",
              },
              {
                title: "No Index",
                value: "noindex",
              },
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
              {
                title: "Follow",
                value: "follow",
              },
              {
                title: "No Follow",
                value: "nofollow",
              },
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
          title: "Property Title",
          type: "string",
          description: "The property title displayed in the banner",
                  },
        {
          name: "backgroundImage",
          title: "Background Image",
          type: "image",
          options: {
            hotspot: true,
          },
                  },
      ],
    },
    { name: "market", title: "Market", type: "string", options: { list: [
      { title: "Australia", value: "au" }, { title: "New Zealand", value: "nz" },
    ] } },
    { name: "city", title: "City", type: "string" },
    { name: "suburb", title: "Suburb", type: "string" },
    { name: "propertyType", title: "Property Type", type: "string",
      options: { list: ["house", "townhouse", "apartment"] } },
    { name: "buyerTypes", title: "Eligible Buyer Types", type: "array", of: [{ type: "string" }] },
    { name: "investmentEligible", title: "Confirmed Investment Eligibility", type: "boolean" },
    { name: "turnkey", title: "Confirmed Turnkey Home", type: "boolean" },
    { name: "offPlan", title: "Confirmed Off-the-Plan Project", type: "boolean" },
    {
      name: "propertyDetails",
      title: "Property Details",
      type: "object",
      fields: [
        {
          name: "status",
          title: "Status",
          type: "string",
          description:
            "For Sale = live on the market. Coming Soon = full listing visible, not yet for sale. Sold Out = completed / no longer available.",
          options: {
            list: [
              { title: "For Sale", value: "for-sale" },
              { title: "Coming Soon", value: "coming-soon" },
              { title: "Sold Out", value: "sold-out" },
            ],
            layout: "radio",
          },
          initialValue: "for-sale",
          validation: (Rule) => Rule.required(),
        },
        { name: "underConstruction", title: "Under Construction", type: "boolean" },
        { name: "bookingAvailable", title: "Visit Booking Available", type: "boolean" },
        { name: "amenitiesVerified", title: "Amenity Names and Distances Verified", type: "boolean" },
        {
          name: "video", title: "Approved Property Video", type: "object", fields: [
            { name: "file", title: "Video", type: "file", options: { accept: "video/mp4,video/webm" } },
            { name: "poster", title: "Preview Image", type: "image", options: { hotspot: true } },
            { name: "captions", title: "English Captions", type: "file", options: { accept: ".vtt" } },
          ],
        },
        {
          name: "mainImage",
          title: "Main Image",
          type: "image",
          options: {
            hotspot: true,
          },
                  },
        {
          name: "images",
          title: "Additional Images",
          type: "array",
          of: [
            {
              type: "image",
              options: {
                hotspot: true,
              },
            },
          ],
          description: "Gallery images for the property",
        },
        {
          name: "specs",
          title: "Property Specifications",
          type: "object",
          fields: [
            {
              name: "beds",
              title: "Beds",
              type: "string",
              description: "e.g., '2', '2-3'",
            },
            {
              name: "baths",
              title: "Baths",
              type: "string",
              description: "e.g., '1.5', '2'",
            },
            {
              name: "carparks",
              title: "Carparks",
              type: "string",
              description: "e.g., '0-1', '1'",
            },
          ],
        },
        {
          name: "units",
          title: "Units",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "name",
                  title: "Unit Name",
                  type: "string",
                  description: "e.g., 'Unit 1 - 2 beds, 1.5 bath'",
                                  },
                {
                  name: "bedroom",
                  title: "Bedrooms",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
                {
                  name: "bathroom",
                  title: "Bathrooms",
                  type: "number",
                  description: "Can be decimal (e.g., 1.5)",
                  validation: (Rule) => Rule.min(0),
                },
                {
                  name: "carpark",
                  title: "Carparks",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
                {
                  name: "floorArea",
                  title: "Floor Area (m²)",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
                {
                  name: "price",
                  title: "Price in Property Market Currency",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
                { name: "zeroParkingConfirmed", title: "Confirmed No Carpark", type: "boolean" },
                { name: "bookingAvailable", title: "Visit Booking Available for This Unit", type: "boolean" },
                { name: "brochure", title: "Unit Brochure", type: "file", options: { accept: ".pdf" } },
              ],
              preview: {
                select: {
                  title: "name",
                  subtitle: "price",
                  bedroom: "bedroom",
                  bathroom: "bathroom",
                },
                prepare({ title, subtitle, bedroom, bathroom }) {
                  return {
                    title: title || "Untitled Unit",
                    subtitle: `$${subtitle?.toLocaleString()} | ${bedroom} bed, ${bathroom} bath`,
                  };
                },
              },
            },
          ],
          validation: (Rule) => Rule.min(1),
        },
      ],
    },
    {
      name: "aboutSection",
      title: "About Property Section",
      type: "object",
      fields: [
        {
          name: "about",
          title: "About Text",
          type: "array",
          of: [
            {
              type: "block",
              styles: [
                { title: "Normal", value: "normal" },
                { title: "H3", value: "h3" },
                { title: "H4", value: "h4" },
              ],
              lists: [{ title: "Bullet", value: "bullet" }],
            },
          ],
          description: "Description about the property (Rich text editor)",
        },
      ],
    },
    {
      name: "brochure",
      title: "Brochure PDF",
      type: "file",
      options: {
        accept: ".pdf",
      },
      description: "PDF brochure file for download",
    },
    {
      name: "buildUpdatesSection",
      title: "Build Updates Section",
      type: "object",
      fields: [
        {
          name: "content",
          title: "Content",
          type: "array",
          of: [
            {
              type: "block",
              styles: [
                { title: "Normal", value: "normal" },
                { title: "H3", value: "h3" },
                { title: "H4", value: "h4" },
              ],
              lists: [{ title: "Bullet", value: "bullet" }],
            },
          ],
          description: "Text content displayed above the image gallery",
        },
        {
          name: "images",
          title: "Build Update Images",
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
                                  },
                {
                  name: "category",
                  title: "Category",
                  type: "string",
                  options: {
                    list: [
                      { title: "Building", value: "Building" },
                      { title: "Interior", value: "Interior" },
                      { title: "Environment", value: "Environment" },
                    ],
                  },
                                  },
                {
                  name: "alt",
                  title: "Alt Text",
                  type: "string",
                  description: "Alternative text for the image",
                },
              ],
              preview: {
                select: {
                  title: "category",
                  media: "image",
                  alt: "alt",
                },
                prepare({ title, media, alt }) {
                  return {
                    title: title || "Uncategorized",
                    subtitle: alt || "Build update image",
                    media: media,
                  };
                },
              },
            },
          ],
          description: "Images organized by category (Building, Interior, Environment)",
        },
      ],
    },
    {
      name: "townhouseFeaturesSection",
      title: "Townhouse Features Section",
      type: "object",
      fields: [
        {
          name: "heading",
          title: "Heading",
          type: "string",
          initialValue: "Townhouse Features",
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
          name: "features",
          title: "Features",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "icon",
                  title: "Icon",
                  type: "image",
                  options: {
                    hotspot: true,
                  },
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
              preview: {
                select: {
                  title: "title",
                  subtitle: "description",
                  media: "icon",
                },
              },
            },
          ],
          validation: (Rule) => Rule.min(1),
        },
      ],
    },
    {
      name: "neighborhoodSection",
      title: "Neighborhood Section",
      type: "object",
      fields: [
        {
          name: "image",
          title: "Neighborhood Image",
          type: "image",
          options: {
            hotspot: true,
          },
        },
        {
          name: "text",
          title: "Neighborhood Text",
          type: "text",
          description: "Description about the neighborhood",
        },
      ],
    },
    {
      name: "distancesSection",
      title: "Distances Section",
      type: "object",
      fields: [
        {
          name: "restaurantsImage",
          title: "Restaurants Card Image",
          type: "image",
          description: "Image for the Restaurants card (falls back to default if empty)",
          options: { hotspot: true },
        },
        {
          name: "shoppingImage",
          title: "Shopping Card Image",
          type: "image",
          description: "Image for the Shopping card (falls back to default if empty)",
          options: { hotspot: true },
        },
        {
          name: "landmarksImage",
          title: "Landmarks Card Image",
          type: "image",
          description: "Image for the Landmarks card (falls back to default if empty)",
          options: { hotspot: true },
        },
        {
          name: "recreationalActivitiesImage",
          title: "Recreation Card Image",
          type: "image",
          description: "Image for the Recreation card (falls back to default if empty)",
          options: { hotspot: true },
        },
        {
          name: "cityLinksAndTransportationImage",
          title: "Transportation Card Image",
          type: "image",
          description: "Image for the Transportation card (falls back to default if empty)",
          options: { hotspot: true },
        },
        {
          name: "restaurants",
          title: "Restaurants",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "name",
                  title: "Name",
                  type: "string",
                                  },
                {
                  name: "distance_km",
                  title: "Distance (km)",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
              ],
              preview: {
                select: {
                  title: "name",
                  subtitle: "distance_km",
                },
                prepare({ title, subtitle }) {
                  return {
                    title: title || "Untitled",
                    subtitle: `${subtitle}km`,
                  };
                },
              },
            },
          ],
        },
        {
          name: "shopping",
          title: "Shopping",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "name",
                  title: "Name",
                  type: "string",
                                  },
                {
                  name: "distance_km",
                  title: "Distance (km)",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
              ],
              preview: {
                select: {
                  title: "name",
                  subtitle: "distance_km",
                },
                prepare({ title, subtitle }) {
                  return {
                    title: title || "Untitled",
                    subtitle: `${subtitle}km`,
                  };
                },
              },
            },
          ],
        },
        {
          name: "landmarks",
          title: "Landmarks",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "name",
                  title: "Name",
                  type: "string",
                                  },
                {
                  name: "distance_km",
                  title: "Distance (km)",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
              ],
              preview: {
                select: {
                  title: "name",
                  subtitle: "distance_km",
                },
                prepare({ title, subtitle }) {
                  return {
                    title: title || "Untitled",
                    subtitle: `${subtitle}km`,
                  };
                },
              },
            },
          ],
        },
        {
          name: "recreationalActivities",
          title: "Recreational Activities",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "name",
                  title: "Name",
                  type: "string",
                                  },
                {
                  name: "distance_km",
                  title: "Distance (km)",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
              ],
              preview: {
                select: {
                  title: "name",
                  subtitle: "distance_km",
                },
                prepare({ title, subtitle }) {
                  return {
                    title: title || "Untitled",
                    subtitle: `${subtitle}km`,
                  };
                },
              },
            },
          ],
        },
        {
          name: "cityLinksAndTransportation",
          title: "City Links and Transportation",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "name",
                  title: "Name",
                  type: "string",
                                  },
                {
                  name: "distance_km",
                  title: "Distance (km)",
                  type: "number",
                  validation: (Rule) => Rule.min(0),
                },
              ],
              preview: {
                select: {
                  title: "name",
                  subtitle: "distance_km",
                },
                prepare({ title, subtitle }) {
                  return {
                    title: title || "Untitled",
                    subtitle: `${subtitle}km`,
                  };
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "processSection",
      title: "Sales Process Section",
      type: "object",
      fields: [
        {
          name: "heading",
          title: "Heading",
          type: "string",
          initialValue: "Our Streamlined Sales Process",
                  },
        {
          name: "steps",
          title: "Process Steps",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "id",
                  title: "Step ID",
                  type: "number",
                                  },
                {
                  name: "title",
                  title: "Step Title",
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
                  name: "iconType",
                  title: "Icon Type",
                  type: "string",
                  options: {
                    list: [
                      { title: "Image", value: "image" },
                      { title: "SVG Code", value: "svg" },
                    ],
                    layout: "radio",
                  },
                  initialValue: "image",
                                  },
                {
                  name: "icon",
                  title: "Icon Image",
                  type: "image",
                  options: {
                    hotspot: true,
                  },
                  hidden: ({ parent }) => parent?.iconType !== "image",
                  validation: (Rule) =>
                    Rule.custom((value, context) => {
                      const parent = context.parent as { iconType?: string };
                      if (parent?.iconType === "image" && !value) {
                        return "Icon image is required when icon type is 'Image'";
                      }
                      return true;
                    }),
                },
                {
                  name: "svgCode",
                  title: "SVG Code",
                  type: "text",
                  description: "Paste SVG code here",
                  hidden: ({ parent }) => parent?.iconType !== "svg",
                  validation: (Rule) =>
                    Rule.custom((value, context) => {
                      const parent = context.parent as { iconType?: string };
                      if (parent?.iconType === "svg" && !value) {
                        return "SVG code is required when icon type is 'SVG'";
                      }
                      return true;
                    }),
                },
              ],
              preview: {
                select: {
                  title: "title",
                  subtitle: "description",
                  media: "icon",
                },
              },
            },
          ],
          validation: (Rule) => Rule.min(1),
        },
      ],
    },
  ],
  preview: {
    select: {
      title: "bannerSection.title",
      subtitle: "slug.current",
      media: "propertyDetails.mainImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled Property",
        subtitle: subtitle ? `/${subtitle}` : "No slug",
        media,
      };
    },
  },
});
