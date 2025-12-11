import { defineType } from "sanity";

export default defineType({
  name: "headerSettings",
  title: "Header & Navigation Settings",
  type: "document",
  fields: [
    {
      name: "logo",
      title: "Logo",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Logo image for the header/navbar",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "logoAlt",
      title: "Logo Alt Text",
      type: "string",
      description: "Alternative text for the logo image",
      initialValue: "PRA Developments Logo",
    },
    {
      name: "navigationLinks",
      title: "Navigation Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "label",
              title: "Link Label",
              type: "string",
              description: "Text displayed in the navigation (e.g., 'HOME', 'ABOUT US')",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "url",
              title: "URL/Route",
              type: "string",
              description: "Internal route (e.g., '/about') or external URL. Leave empty if link has dropdown only.",
            },
            {
              name: "hasDropdown",
              title: "Has Dropdown Menu",
              type: "boolean",
              description: "Enable dropdown menu for this navigation link",
              initialValue: false,
            },
            {
              name: "dropdownItems",
              title: "Dropdown Items",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    {
                      name: "label",
                      title: "Item Label",
                      type: "string",
                      description: "Text displayed in the dropdown menu",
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
                    {
                      name: "hasSubDropdown",
                      title: "Has Sub-Dropdown Menu",
                      type: "boolean",
                      description: "Enable nested sub-dropdown menu for this item",
                      initialValue: false,
                    },
                    {
                      name: "subDropdownItems",
                      title: "Sub-Dropdown Items",
                      type: "array",
                      of: [
                        {
                          type: "object",
                          fields: [
                            {
                              name: "label",
                              title: "Sub-Item Label",
                              type: "string",
                              description: "Text displayed in the sub-dropdown menu",
                              validation: (Rule) => Rule.required(),
                            },
                            {
                              name: "url",
                              title: "URL/Route",
                              type: "string",
                              description: "Internal route or external URL",
                              validation: (Rule) => Rule.required(),
                            },
                            {
                              name: "isExternal",
                              title: "External Link",
                              type: "boolean",
                              description: "Check if this link opens in a new tab",
                              initialValue: true,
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
                      hidden: ({ parent }) => !parent?.hasSubDropdown,
                      validation: (Rule) =>
                        Rule.custom((value, context) => {
                          const parent = context.parent as { hasSubDropdown?: boolean };
                          if (parent?.hasSubDropdown && (!value || !Array.isArray(value) || value.length === 0)) {
                            return "At least one sub-dropdown item is required when sub-dropdown is enabled";
                          }
                          return true;
                        }),
                    },
                  ],
                  preview: {
                    select: {
                      title: "label",
                      subtitle: "url",
                      hasSubDropdown: "hasSubDropdown",
                    },
                    prepare({ title, subtitle, hasSubDropdown }) {
                      return {
                        title: title || "Untitled Item",
                        subtitle: hasSubDropdown ? `${subtitle} (has sub-menu)` : subtitle,
                      };
                    },
                  },
                },
              ],
              hidden: ({ parent }) => !parent?.hasDropdown,
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const parent = context.parent as { hasDropdown?: boolean };
                  if (parent?.hasDropdown && (!value || !Array.isArray(value) || value.length === 0)) {
                    return "At least one dropdown item is required when dropdown is enabled";
                  }
                  return true;
                }),
            },
          ],
          preview: {
            select: {
              title: "label",
              url: "url",
              hasDropdown: "hasDropdown",
            },
            prepare({ title, url, hasDropdown }) {
              return {
                title: title || "Untitled Link",
                subtitle: hasDropdown ? "Has dropdown menu" : url || "No URL",
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: "callUsButton",
      title: "Call Us Button",
      type: "object",
      fields: [
        {
          name: "enabled",
          title: "Enable Call Us Button",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "label",
          title: "Button Label",
          type: "string",
          description: "Text displayed on the button (e.g., 'CALL US')",
          initialValue: "CALL US",
          hidden: ({ parent }) => !parent?.enabled,
        },
        {
          name: "phoneNumber",
          title: "Phone Number",
          type: "string",
          description: "Phone number in tel: format (e.g., '+64272696357')",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parent = context.parent as { enabled?: boolean };
              if (parent?.enabled && !value) {
                return "Phone number is required when button is enabled";
              }
              return true;
            }),
          hidden: ({ parent }) => !parent?.enabled,
        },
      ],
    },
    {
      name: "sidebar",
      title: "Sidebar (Hamburger Menu) Settings",
      type: "object",
      fields: [
        {
          name: "logo",
          title: "Sidebar Logo",
          type: "image",
          options: {
            hotspot: true,
          },
          description: "Logo image displayed in the sidebar (typically white version)",
        },
        {
          name: "logoAlt",
          title: "Sidebar Logo Alt Text",
          type: "string",
          description: "Alternative text for the sidebar logo image",
          initialValue: "PRA Developments Logo",
        },
        {
          name: "navigationLinks",
          title: "Sidebar Navigation Links",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                {
                  name: "label",
                  title: "Link Label",
                  type: "string",
                  description: "Text displayed in the sidebar (e.g., 'HOME', 'ABOUT')",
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
                {
                  name: "hoverImage",
                  title: "Hover Image",
                  type: "image",
                  options: {
                    hotspot: true,
                  },
                  description: "Image displayed when hovering over this link (optional)",
                },
              ],
              preview: {
                select: {
                  title: "label",
                  subtitle: "url",
                  isExternal: "isExternal",
                },
                prepare({ title, subtitle, isExternal }) {
                  return {
                    title: title || "Untitled Link",
                    subtitle: isExternal ? `${subtitle} (external)` : subtitle,
                  };
                },
              },
            },
          ],
          validation: (Rule) => Rule.required().min(1),
        },
        {
          name: "contactLink",
          title: "Contact Us Link",
          type: "object",
          fields: [
            {
              name: "label",
              title: "Link Label",
              type: "string",
              description: "Text displayed for the contact link (e.g., 'Contact Us')",
              initialValue: "Contact Us",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "url",
              title: "URL/Route",
              type: "string",
              description: "Internal route (e.g., '/contact') or external URL",
              initialValue: "/contact",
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
        },
      ],
    },
  ],
  preview: {
    select: {
      logo: "logo",
    },
    prepare() {
      return {
        title: "Header & Navigation Settings",
      };
    },
  },
});

