import { defineType } from "sanity";

export default defineType({
  name: "propertiesInquireSection",
  title: "Properties Inquire Section",
  type: "document",
  description:
    "Links and labels for the Inquire split-section on property detail pages (Properties / Portfolio / Email).",
  fields: [
    {
      name: "propertiesLabel",
      title: "Properties Label",
      type: "string",
      description: "Label for the Properties link (e.g. Properties)",
      initialValue: "Properties",
    },
    {
      name: "propertiesLink",
      title: "Properties Link",
      type: "string",
      description: "URL for the Properties section (e.g. /properties)",
      initialValue: "/properties",
    },
    {
      name: "portfolioLabel",
      title: "Portfolio Label",
      type: "string",
      description: "Label for the Portfolio link (e.g. Portfolio)",
      initialValue: "Portfolio",
    },
    {
      name: "portfolioLink",
      title: "Portfolio Link",
      type: "string",
      description: "URL for the Portfolio section (e.g. /portfolio)",
      initialValue: "/portfolio",
    },
    {
      name: "inquireEmail",
      title: "Inquire Email",
      type: "string",
      description:
        "Email address for the central inquire button (mailto link)",
      initialValue: "paiman@pradevelopments.com.au",
    },
  ],
});
