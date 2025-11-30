import { defineType } from "sanity";

export default defineType({
  name: "howWeBuildBuildingProcessSection",
  title: "How We Build Building Process Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "The main heading for the building process section",
      initialValue: "Our Building Process in Christchurch",
      validation: (Rule) => Rule.required(),
    },
  ],
});

