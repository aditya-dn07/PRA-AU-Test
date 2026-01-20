import { defineType } from "sanity";

export default defineType({
  name: "propertiesBuyerPathwaysSection",
  title: "Properties Buyer Pathways Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main heading for the buyer pathways section",
      validation: (Rule) => Rule.required(),
      initialValue: "Choose the Path That Fits You",
    },
    {
      name: "firstHomeBuyerTitle",
      title: "First-Home Buyers Title",
      type: "string",
      description: "Title for the first-home buyers tile",
      validation: (Rule) => Rule.required(),
      initialValue: "First‑Home Buyers",
    },
    {
      name: "firstHomeBuyerDescription",
      title: "First-Home Buyers Description",
      type: "text",
      description: "Description for the first-home buyers tile",
      validation: (Rule) => Rule.required(),
      rows: 3,
      initialValue:
        "Affordable, practical homes with clear pricing and guidance throughout the process.",
    },
    {
      name: "firstHomeBuyerCtaText",
      title: "First-Home Buyers CTA Text",
      type: "string",
      description: "Text for the first-home buyers CTA button",
      validation: (Rule) => Rule.required(),
      initialValue: "First‑Home Buyer Guide",
    },
    {
      name: "firstHomeBuyerCtaLink",
      title: "First-Home Buyers CTA Link",
      type: "string",
      description: "URL or route for the first-home buyers CTA",
      validation: (Rule) => Rule.required(),
      initialValue: "/first-home-buyer-guide",
    },
    {
      name: "firstHomeBuyerImage",
      title: "First-Home Buyers Image",
      type: "image",
      description: "Background image for the first-home buyers tile",
      options: {
        hotspot: true,
      },
    },
    {
      name: "investorTitle",
      title: "Investors Title",
      type: "string",
      description: "Title for the investors tile",
      validation: (Rule) => Rule.required(),
      initialValue: "Investors",
    },
    {
      name: "investorDescription",
      title: "Investors Description",
      type: "text",
      description: "Description for the investors tile",
      validation: (Rule) => Rule.required(),
      rows: 3,
      initialValue:
        "Properties selected for location strength, demand, and long‑term value.",
    },
    {
      name: "investorCtaText",
      title: "Investors CTA Text",
      type: "string",
      description: "Text for the investors CTA button",
      validation: (Rule) => Rule.required(),
      initialValue: "Investment Guide",
    },
    {
      name: "investorCtaLink",
      title: "Investors CTA Link",
      type: "string",
      description: "URL or route for the investors CTA",
      validation: (Rule) => Rule.required(),
      initialValue: "/investment-guide",
    },
    {
      name: "investorImage",
      title: "Investors Image",
      type: "image",
      description: "Background image for the investors tile",
      options: {
        hotspot: true,
      },
    },
  ],
});
