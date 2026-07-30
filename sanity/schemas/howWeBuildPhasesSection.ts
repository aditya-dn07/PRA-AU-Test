import { defineType } from "sanity";

export default defineType({
  name: "howWeBuildPhasesSection",
  title: "How We Build Phases Section",
  type: "document",
  fields: [
    {
      name: "phases",
      title: "Phases",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "phaseNumber",
              title: "Phase Number",
              type: "number",
              description: "The phase number (1-5)",
              validation: (Rule) => Rule.min(1).max(5),
            },
            {
              name: "title",
              title: "Phase Title",
              type: "string",
              description: "The full phase title (e.g., 'Phase 1: Selecting the Finest Land')",
                          },
            {
              name: "shortTitle",
              title: "Short Title",
              type: "string",
              description: "Short title for the phase indicator (e.g., 'Selecting the Finest Land')",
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
              description: "The detailed description text for this phase",
                          },
            {
              name: "images",
              title: "Images",
              type: "array",
              of: [
                {
                  type: "image",
                  options: {
                    hotspot: true,
                  },
                },
              ],
              description: "Images for this phase (typically 2-3 images)",
              validation: (Rule) => Rule.min(1),
            },
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "shortTitle",
              phaseNumber: "phaseNumber",
              media: "images.0",
            },
            prepare({ title, subtitle, phaseNumber, media }) {
              return {
                title: `Phase ${phaseNumber}: ${subtitle || title}`,
                subtitle: title,
                media,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(10),
    },
  ],
});

