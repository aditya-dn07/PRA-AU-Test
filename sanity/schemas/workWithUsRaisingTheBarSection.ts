import { defineType } from "sanity";

export default defineType({
  name: "workWithUsRaisingTheBarSection",
  title: "Work With Us Raising The Bar Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "The main heading text",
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
      name: "email",
      title: "Email Address",
      type: "string",
      description: "Email contact information",
      validation: (Rule) => Rule.email(),
      initialValue: "paiman@pradevelopments.com.au",
    },
    {
      name: "phone",
      title: "Phone Number",
      type: "string",
      description: "Phone contact information",
      initialValue: "+61 424 715 722",
    },
  ],
});

