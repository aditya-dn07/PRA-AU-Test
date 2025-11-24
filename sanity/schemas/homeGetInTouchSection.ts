import { defineType } from "sanity";

export default defineType({
  name: "homeGetInTouchSection",
  title: "Home Get In Touch Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
    },
    {
      name: "formFields",
      title: "Form Configuration",
      type: "object",
      fields: [
        {
          name: "showResidenceType",
          title: "Show Residence Type Field",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "showBuyerType",
          title: "Show Buyer Type Field",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "residenceTypes",
          title: "Residence Types",
          type: "array",
          of: [{ type: "string" }],
        },
        {
          name: "buyerTypes",
          title: "Buyer Types",
          type: "array",
          of: [{ type: "string" }],
        },
      ],
    },
  ],
});

