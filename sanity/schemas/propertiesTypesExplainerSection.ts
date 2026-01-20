import { defineType } from "sanity";

export default defineType({
  name: "propertiesTypesExplainerSection",
  title: "Properties Types Explainer Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main heading for the property types explainer section",
      validation: (Rule) => Rule.required(),
      initialValue: "What Types of Properties Do We Offer?",
    },
    {
      name: "townhousesDescription",
      title: "Townhouses Description",
      type: "text",
      description: "Description for townhouses",
      validation: (Rule) => Rule.required(),
      rows: 3,
      initialValue:
        "Designed for low‑maintenance living with modern layouts and efficient use of space.",
    },
    {
      name: "housesDescription",
      title: "Houses Description",
      type: "text",
      description: "Description for houses",
      validation: (Rule) => Rule.required(),
      rows: 3,
      initialValue:
        "Standalone homes with practical floor plans, premium finishes, and move‑in ready inclusions.",
    },
    {
      name: "availabilityNote",
      title: "Availability Note",
      type: "text",
      description: "Note about availability (shown below property types)",
      validation: (Rule) => Rule.required(),
      rows: 2,
      initialValue:
        "Availability depends on project and location. View individual listings for details.",
    },
  ],
});
