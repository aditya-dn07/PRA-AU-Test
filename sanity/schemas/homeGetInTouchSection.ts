import { defineType } from "sanity";

export default defineType({
  name: "homeGetInTouchSection",
  title: "Home Get In Touch Section",
  type: "document",
  fields: [
    {
      name: "smallTitle",
      title: "Small Title",
      type: "string",
      description: "Uppercase label shown above the main heading, e.g. 'GET IN TOUCH'",
    },
    {
      name: "heading",
      title: "Main Heading",
      type: "string",
      description: "Primary heading for the right-hand side content",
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
      description: "Supporting descriptive text shown under the main heading on the right-hand side",
    },
    {
      name: "formTitle",
      title: "Form Title",
      type: "string",
      description: "Title shown above the form on the left side",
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

