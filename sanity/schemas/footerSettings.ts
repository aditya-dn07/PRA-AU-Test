import { defineType } from "sanity";

export default defineType({
  name: "footerSettings",
  title: "Footer Settings",
  type: "document",
  fields: [
    {
      name: "addressSection",
      title: "Address Section",
      type: "object",
      fields: [
        {
          name: "heading",
          title: "Section Heading",
          type: "string",
          description: "Heading for the address section (e.g., 'Address')",
          initialValue: "Address",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "location",
          title: "Location",
          type: "string",
          description: "Location text (e.g., 'Perth, Western Australia')",
          validation: (Rule) => Rule.required(),
        },
        {
          name: "contacts",
          title: "Contact Information",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "phoneNumber",
                  title: "Phone Number",
                  type: "string",
                  description: "Phone number in tel: format (e.g., '+61 8 1234 5678')",
                },
                {
                  name: "email",
                  title: "Email Address",
                  type: "string",
                  description: "Email address",
                },
              ],
              preview: {
                select: {
                  phone: "phoneNumber",
                  email: "email",
                },
                prepare({ phone, email }) {
                  return {
                    title: phone || email || "Untitled Contact",
                    subtitle: phone && email ? `${phone} • ${email}` : phone || email,
                  };
                },
              },
            },
          ],
          validation: (Rule) => Rule.min(1),
        },
        {
          name: "socialMediaLinks",
          title: "Social Media Links",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "platform",
                  title: "Platform",
                  type: "string",
                  options: {
                    list: [
                      { title: "Facebook", value: "facebook" },
                      { title: "Instagram", value: "instagram" },
                      { title: "LinkedIn", value: "linkedin" },
                      { title: "YouTube", value: "youtube" },
                      { title: "Twitter", value: "twitter" },
                      { title: "TikTok", value: "tiktok" },
                      { title: "Other", value: "other" },
                    ],
                  },
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "url",
                  title: "URL",
                  type: "url",
                  description: "Full URL to the social media profile",
                  validation: (Rule) => Rule.required().uri({ scheme: ["http", "https"] }),
                },
                {
                  name: "customIcon",
                  title: "Custom Icon",
                  type: "image",
                  description: "Optional custom icon (if platform is 'Other')",
                  options: {
                    hotspot: true,
                  },
                  hidden: ({ parent }) => parent?.platform !== "other",
                },
              ],
              preview: {
                select: {
                  platform: "platform",
                  url: "url",
                },
                prepare({ platform, url }) {
                  const platformNames: Record<string, string> = {
                    facebook: "Facebook",
                    instagram: "Instagram",
                    linkedin: "LinkedIn",
                    youtube: "YouTube",
                    twitter: "Twitter",
                    tiktok: "TikTok",
                    other: "Other",
                  };
                  return {
                    title: platformNames[platform] || "Social Media",
                    subtitle: url,
                  };
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "linkColumns",
      title: "Link Columns",
      type: "array",
      description: "Footer link columns (Quick Links, Properties, etc.)",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "heading",
              title: "Column Heading",
              type: "string",
              description: "Optional heading for this column (e.g., 'Quick Links')",
            },
            {
              name: "topMargin",
              title: "Add Top Margin on Desktop",
              type: "boolean",
              description: "Add top margin on desktop (md:mt-16)",
              initialValue: false,
            },
            {
              name: "links",
              title: "Links",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    {
                      name: "label",
                      title: "Link Label",
                      type: "string",
                      description: "Text displayed for the link",
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: "url",
                      title: "URL/Route",
                      type: "string",
                      description: "Internal route (e.g., '/about') or external URL",
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: "isExternal",
                      title: "External Link",
                      type: "boolean",
                      description: "Check if this link opens in a new tab",
                      initialValue: false,
                    },
                  ],
                  preview: {
                    select: {
                      title: "label",
                      subtitle: "url",
                    },
                  },
                },
              ],
              validation: (Rule) => Rule.required().min(1),
            },
          ],
          preview: {
            select: {
              heading: "heading",
              linkCount: "links",
            },
            prepare({ heading, linkCount }) {
              const count = Array.isArray(linkCount) ? linkCount.length : 0;
              return {
                title: heading || "Link Column",
                subtitle: `${count} link${count !== 1 ? "s" : ""}`,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(4),
    },
    {
      name: "largeLogo",
      title: "Large Logo Text",
      type: "object",
      fields: [
        {
          name: "enabled",
          title: "Enable Large Logo",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "text",
          title: "Logo Text",
          type: "string",
          description: "Large text logo (e.g., 'pra')",
          initialValue: "pra",
          hidden: ({ parent }) => !parent?.enabled,
        },
      ],
    },
    {
      name: "bottomSection",
      title: "Bottom Footer Section",
      type: "object",
      fields: [
        {
          name: "copyright",
          title: "Copyright Text",
          type: "object",
          fields: [
            {
              name: "companyName",
              title: "Company Name",
              type: "string",
              description: "Company name (e.g., 'PRA Developments')",
              initialValue: "PRA Developments",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "designerCredit",
              title: "Designer Credit",
              type: "string",
              description: "Design credit text (e.g., 'Design by Digital Neighbour')",
            },
          ],
        },
        {
          name: "backToTop",
          title: "Back to Top Button",
          type: "object",
          fields: [
            {
              name: "enabled",
              title: "Enable Back to Top Button",
              type: "boolean",
              initialValue: true,
            },
            {
              name: "label",
              title: "Button Label",
              type: "string",
              description: "Text displayed next to the button (e.g., 'BACK TO TOP')",
              initialValue: "BACK TO TOP",
              hidden: ({ parent }) => !parent?.enabled,
            },
          ],
        },
        {
          name: "legalLinks",
          title: "Legal Links",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "label",
                  title: "Link Label",
                  type: "string",
                  description: "Text displayed for the link (e.g., 'ACCESSIBILITY')",
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: "url",
                  title: "URL/Route",
                  type: "string",
                  description: "Internal route (e.g., '/accessibility')",
                  validation: (Rule) => Rule.required(),
                },
              ],
              preview: {
                select: {
                  title: "label",
                  subtitle: "url",
                },
              },
            },
          ],
        },
      ],
    },
  ],
  preview: {
    select: {},
    prepare() {
      return {
        title: "Footer Settings",
      };
    },
  },
});

