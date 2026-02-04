import { defineType } from "sanity";

export default defineType({
  name: "propertiesOffPlanTurnkeySection",
  title: "Properties Off-Plan & Turnkey Section",
  type: "document",
  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
      description: "Main heading for the off-plan & turnkey section",
      validation: (Rule) => Rule.required(),
      initialValue: "Move‑In Ready & Off‑the‑Plan Options",
    },
    {
      name: "content",
      title: "Content",
      type: "text",
      description: "Main content paragraph about off-plan and turnkey options",
      validation: (Rule) => Rule.required(),
      rows: 4,
      initialValue:
        "Some buyers prefer immediate certainty, while others are open to off‑the‑plan opportunities. PRA Developments offers both, with a clear explanation of pricing, timelines, and inclusions.",
    },
    {
      name: "keyAssurances",
      title: "Key Assurances",
      type: "array",
      description: "List of key assurances (bullet points)",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(1),
      initialValue: [
        "Fixed‑price contracts",
        "Clear documentation",
        "Australian‑standard warranties",
        "Transparent communication",
      ],
    },
    {
      name: "buyingOffPlanText",
      title: "Buying Off the Plan Link Text",
      type: "string",
      description: "Text for the 'Buying Off the Plan' link",
      validation: (Rule) => Rule.required(),
      initialValue: "Buying Off the Plan",
    },
    {
      name: "buyingOffPlanLink",
      title: "Buying Off the Plan Link",
      type: "string",
      description: "URL or route for the 'Buying Off the Plan' link",
      validation: (Rule) => Rule.required(),
      initialValue: "/buying-off-the-plan-guide",
    },
    {
      name: "turnkeyHomesText",
      title: "Turnkey Homes Link Text",
      type: "string",
      description: "Text for the 'Turnkey Homes' link",
      validation: (Rule) => Rule.required(),
      initialValue: "Turnkey Homes",
    },
    {
      name: "turnkeyHomesLink",
      title: "Turnkey Homes Link",
      type: "string",
      description: "URL or route for the 'Turnkey Homes' link",
      validation: (Rule) => Rule.required(),
      initialValue: "/perth-turnkey-homes-developers",
    },
    {
      name: "offPlanImage",
      title: "Off-the-Plan Image",
      type: "image",
      description: "Background image for the 'Buying Off the Plan' card",
      options: {
        hotspot: true,
      },
    },
    {
      name: "turnkeyImage",
      title: "Turnkey Homes Image",
      type: "image",
      description: "Background image for the 'Turnkey Homes' card",
      options: {
        hotspot: true,
      },
    },
  ],
});
