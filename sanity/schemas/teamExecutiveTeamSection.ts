import { defineType } from "sanity";

export default defineType({
  name: "teamExecutiveTeamSection",
  title: "Team Executive Team Section",
  type: "document",
  fields: [
    {
      name: "sectionTitle",
      title: "Section Title",
      type: "string",
      description: "The main title for the executive team section",
      initialValue: "Meet Our Executive Team",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "teamMembers",
      title: "Team Members",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "role",
              title: "Role/Title",
              type: "string",
              description: "e.g., CEO, CFO, etc.",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: "phone",
              title: "Phone Number",
              type: "string",
              description: "e.g., +61 424 715 722",
            },
            {
              name: "email",
              title: "Email Address",
              type: "string",
              description: "e.g., paiman@pradevelopments.com.au",
              validation: (Rule) => Rule.email(),
            },
          ],
          preview: {
            select: {
              title: "name",
              subtitle: "role",
              media: "image",
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
  ],
});

