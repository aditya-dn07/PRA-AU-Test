import { defineType } from "sanity";

export default defineType({
  name: "homeCostValueInterestSection",
  title: "Home Cost Value Interest Section",
  type: "document",
  fields: [
    { name: "sourceDetails", title: "Perth Market Figure Sources and Dates", type: "text", rows: 3 },
    {
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "averagePropertyPrice",
      title: "Average Property Price",
      type: "string",
    },
    {
      name: "annualValueGrowth",
      title: "Annual Value Growth",
      type: "string",
    },
    {
      name: "currentMortgageRates",
      title: "Current Mortgage Rates",
      type: "string",
    },
  ],
});

