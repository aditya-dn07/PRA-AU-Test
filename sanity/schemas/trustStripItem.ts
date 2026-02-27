import { defineType } from "sanity";

export default defineType({
  name: "trustStripItem",
  title: "Trust Strip Item",
  type: "object",
  fields: [
    {
      name: "icon",
      title: "Icon",
      type: "string",
      description: "Icon style to use",
      options: {
        list: [
          { title: "Shield", value: "shield" },
          { title: "Check", value: "check" },
          { title: "Document", value: "document" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
    },
    {
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required().min(2),
    },
  ],
  preview: {
    select: { title: "label" },
    prepare({ title }) {
      return {
        title: title || "Trust strip item",
      };
    },
  },
});

