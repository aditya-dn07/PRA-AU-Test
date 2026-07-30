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

