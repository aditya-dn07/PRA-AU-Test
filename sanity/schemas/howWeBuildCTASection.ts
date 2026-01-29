import { defineType } from "sanity";

export default defineType({
  name: "howWeBuildCTASection",
  title: "Ready to Make the Shift CTA Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main heading (e.g. 'Ready to make the shift?')",
      validation: (Rule) => Rule.required(),
      initialValue: "Ready to make the shift?",
    },
    {
      name: "subtitle",
      title: "Subtitle / Description",
      type: "string",
      description:
        "Call to action text below the heading (e.g. 'Contact us and begin your journey...')",
      initialValue:
        "Contact us and begin your journey towards owning your dream house today!",
    },
    {
      name: "email",
      title: "Email Address",
      type: "string",
      description: "Contact email displayed in the section",
      validation: (Rule) => Rule.required(),
      initialValue: "paiman@pradevelopments.com.au",
    },
    {
      name: "phone",
      title: "Phone Number",
      type: "string",
      description: "Contact phone number displayed in the section",
      validation: (Rule) => Rule.required(),
      initialValue: "+61 424 715 722",
    },
  ],
});
