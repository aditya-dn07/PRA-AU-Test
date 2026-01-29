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
      validation: (Rule) => Rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      description: "The description paragraph",
      validation: (Rule) => Rule.required(),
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

