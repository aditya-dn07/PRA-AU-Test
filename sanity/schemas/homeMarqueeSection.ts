import { defineType } from "sanity";

export default defineType({
  name: "homeMarqueeSection",
  title: "Home Marquee Section",
  type: "document",
  fields: [
    {
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Background image for the marquee section",
    },
    {
      name: "iconItems",
      title: "Icon Items (Live, Work, Play)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "label",
              title: "Label",
              type: "string",
              description: "Text label displayed below the icon (e.g., 'Live', 'Work', 'Play')",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "iconType",
              title: "Icon Type",
              type: "string",
              options: {
                list: [
                  { title: "Home", value: "home" },
                  { title: "Laptop", value: "laptop" },
                  { title: "Slide", value: "slide" },
                  { title: "Custom Image", value: "custom" },
                ],
                layout: "radio",
              },
              initialValue: "custom",
              description: "Choose a predefined icon or upload a custom image",
            },
            {
              name: "icon",
              title: "Icon Image",
              type: "image",
              options: {
                hotspot: true,
              },
              description: "Icon image (SVG or PNG) - required when using Custom Image",
              hidden: ({ parent }) => parent?.iconType !== "custom",
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const parent = context.parent as { iconType?: string };
                  if (parent?.iconType === "custom" && !value) {
                    return "Icon image is required when icon type is 'Custom Image'";
                  }
                  return true;
                }),
            },
          ],
          preview: {
            select: {
              title: "label",
              media: "icon",
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(3).min(1),
      description: "Three icon items displayed at the top (Live, Work, Play)",
    },
    {
      name: "marqueeText",
      title: "Marquee Text",
      type: "string",
      description: "Text to display in the scrolling marquee strips (e.g., 'PRA DEVELOPMENTS')",
      validation: (Rule) => Rule.required(),
    },
  ],
});

