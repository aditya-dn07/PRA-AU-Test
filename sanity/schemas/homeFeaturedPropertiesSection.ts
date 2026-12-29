import { defineType } from "sanity";

export default defineType({
  name: "homeFeaturedPropertiesSection",
  title: "Home Featured Properties Section",
  type: "document",
  fields: [
    { name: "featuredProperty", title: "Featured Australian Property", type: "reference", to: [{ type: "property" }] },
    { name: "propertyIntro", title: "Australian Property Introduction", type: "text", rows: 3 },
    {
      name: "interiors", title: "Australian Interior Showcase", type: "array", of: [{
        type: "object", fields: [
          { name: "room", title: "Room", type: "string", options: { list: ["Living Rooms", "Bedrooms", "Kitchens", "Bathrooms"] } },
          { name: "enabled", title: "Show This Room", type: "boolean", initialValue: true },
          { name: "image", title: "Approved Australian Image", type: "image", options: { hotspot: true } },
          { name: "alt", title: "Image Description", type: "string" },
          { name: "description", title: "Room Description", type: "text", rows: 3 },
        ],
      }],
    },
    {
      name: "smallTitle",
      title: "Small Title",
      type: "string",
      description: "Uppercase label shown above the main heading, e.g. “Featured Properties”.",
    },
    {
      name: "heading",
      title: "Main Heading",
      type: "string",
      description: "Primary heading for the right-hand side content.",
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
      description:
        "Supporting descriptive text shown under the main heading on the right-hand side.",
    },
    {
      name: "heroImage",
      title: "Right-hand Side Image",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Featured image shown on the right-hand side (e.g. Cashel Street property).",
    },
    {
      name: "sections",
      title: "Featured Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
                          },
            {
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true,
              },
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
    },
  ],
});

