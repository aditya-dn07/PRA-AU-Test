import { defineType } from "sanity";

export default defineType({
  name: "aboutTwoImageSection",
  title: "About Two Image Section",
  type: "document",
  fields: [
    {
      name: "leftImage",
      title: "Left Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "leftImageAlt",
      title: "Left Image Alt Text",
      type: "string",
    },
    {
      name: "rightImage",
      title: "Right Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "rightImageAlt",
      title: "Right Image Alt Text",
      type: "string",
    },
  ],
});


