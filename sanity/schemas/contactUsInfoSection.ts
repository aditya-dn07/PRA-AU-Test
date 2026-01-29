import { defineType } from "sanity";

export default defineType({
  name: "contactUsInfoSection",
  title: "Contact Us Information Section",
  type: "document",
  fields: [
    {
      name: "address",
      title: "Address",
      type: "object",
      fields: [
        {
          name: "label",
          title: "Label",
          type: "string",
          description: "Section label (e.g., 'ADDRESS')",
          initialValue: "ADDRESS",
        },
        {
          name: "location",
          title: "Location",
          type: "string",
          description: "The address or location text (e.g., 'Perth, Australia')",
          initialValue: "Perth, Australia",
          validation: (Rule) => Rule.required(),
        },
      ],
    },
    {
      name: "generalInquiries",
      title: "General Inquiries",
      type: "object",
      fields: [
        {
          name: "label",
          title: "Label",
          type: "string",
          description: "Section label (e.g., 'GENERAL INQUIRIES')",
          initialValue: "GENERAL INQUIRIES",
        },
        {
          name: "contacts",
          title: "Contacts",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "phone",
                  title: "Phone Number",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "email",
                  title: "Email Address",
                  type: "string",
                  validation: (Rule) => Rule.email().required(),
                },
              ],
            },
          ],
          validation: (Rule) => Rule.min(1),
        },
      ],
    },
    {
      name: "businessHours",
      title: "Business Hours",
      type: "object",
      fields: [
        {
          name: "label",
          title: "Label",
          type: "string",
          description: "Section label (e.g., 'OPERATING HOURS' or 'BUSINESS HOURS')",
          initialValue: "OPERATING HOURS",
        },
        {
          name: "hours",
          title: "Hours",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "dayRange",
                  title: "Day Range",
                  type: "string",
                  description: "e.g., 'Monday - Friday', 'Saturday', 'Sunday'",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "time",
                  title: "Time",
                  type: "string",
                  description: "e.g., '8 AM - 7 PM', 'By Appointment Only'",
                  validation: (Rule) => Rule.required(),
                },
              ],
            },
          ],
          validation: (Rule) => Rule.min(1),
        },
      ],
    },
  ],
});

