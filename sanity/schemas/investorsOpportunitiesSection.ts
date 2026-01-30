import { defineType } from "sanity";

export default defineType({
  name: "investorsOpportunitiesSection",
  title: "Investors Opportunities Section",
  type: "document",
  fields: [
    {
      name: "sectionHeading",
      title: "Section Heading",
      type: "string",
      description: "e.g. Investment Opportunities & Property Search",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "sectionDescription",
      title: "Section Description",
      type: "text",
      rows: 2,
      description:
        "e.g. Explore current and upcoming investment properties developed by PRA Developments.",
    },
    {
      name: "searchHeading",
      title: "Search Heading",
      type: "string",
      description: "e.g. Search Investment Properties",
      initialValue: "Search Investment Properties",
    },
    {
      name: "locationLabel",
      title: "Location Filter Label",
      type: "string",
      initialValue: "Location (Perth & surrounding growth areas)",
    },
    {
      name: "bedroomsLabel",
      title: "Bedrooms Filter Label",
      type: "string",
      initialValue: "Number of bedrooms",
    },
    {
      name: "priceRangeLabel",
      title: "Price Range Filter Label",
      type: "string",
      initialValue: "Price range",
    },
    {
      name: "featuredHeading",
      title: "Featured Investment Properties Heading",
      type: "string",
      initialValue: "Featured Investment Properties",
    },
    {
      name: "featuredIntro",
      title: "Featured Intro",
      type: "string",
      description: "e.g. Each investment opportunity includes:",
      initialValue: "Each investment opportunity includes:",
    },
    {
      name: "featuredItems",
      title: "Featured Items (bullet list)",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Bullet points: Project location, Available units, Thoughtfully designed layouts, etc.",
      initialValue: [
        "Project location",
        "Available units",
        "Thoughtfully designed layouts",
        "Price or price by negotiation",
      ],
    },
    {
      name: "featuredClosing",
      title: "Featured Closing Text",
      type: "text",
      rows: 2,
      initialValue:
        "All properties are developed with modern buyers and tenants in mind.",
    },
    {
      name: "formTitle",
      title: "Inquiry Form Title",
      type: "string",
      description: "e.g. Don't Miss Out on the Perfect Property",
      initialValue: "Don't Miss Out on the Perfect Property",
    },
  ],
});
