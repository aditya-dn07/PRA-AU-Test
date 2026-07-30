import { defineType } from "sanity";

export default defineType({
  name: "workWithUsBecomeContractorSection",
  title: "Work With Us Become Contractor Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      description: "The main heading (e.g., 'Become a Contractor')",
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
      description: "The description paragraph",
          },
    {
      name: "callToActionButtonText",
      title: "Call to Action Button Text",
      type: "string",
      description: "Text for the call to action button",
      initialValue: "CALL NOW",
    },
    {
      name: "phoneNumber",
      title: "Phone Number",
      type: "string",
      description: "Phone number for the call to action button",
      initialValue: "+61 424 715 722",
    },
  ],
});

