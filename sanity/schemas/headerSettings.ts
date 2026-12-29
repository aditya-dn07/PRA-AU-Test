import { australianTelHref } from "../../lib/link-url";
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
                                          },
                    {
                      name: "url",
                      title: "URL/Route",
                      type: "string",
                      description: "Internal route (e.g., '/about') or external URL",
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
                                                          },
                            {
                              name: "url",
                              title: "URL/Route",
                              type: "string",
                              description: "Internal route or external URL",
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
      validation: (Rule) => Rule.min(1),
    },
    {
      name: "callUsButton",
      title: "Contact Button (Navbar)",
      type: "object",
      description:
        "The right-side CTA button in the navbar. Can be a link to Contact Us page or a phone call.",
      fields: [
        {
          name: "enabled",
          title: "Enable Contact Button",
          type: "boolean",
          initialValue: true,
        },
        {
          name: "actionType",
          title: "Button Action",
          type: "string",
          description: "Link: redirects to a page. Call: opens phone dialer.",
          options: {
            list: [
              { title: "Contact Us (redirect to page)", value: "redirect" },
              { title: "Call Us (phone dialer)", value: "call" },
            ],
            layout: "radio",
          },
          initialValue: "redirect",
          hidden: ({ parent }) => !parent?.enabled,
        },
        {
          name: "label",
          title: "Button Label",
          type: "string",
          description: "Text displayed on the button (e.g., 'CONTACT US', 'CALL US')",
          initialValue: "Contact Us",
          hidden: ({ parent }) => !parent?.enabled,
        },
        {
          name: "url",
          title: "Redirect URL",
          type: "string",
          description:
            "Where to redirect when action is 'Contact Us'. Internal route (e.g., '/contact-us') or external URL.",
          initialValue: "/contact-us",
          hidden: ({ parent }) =>
            !parent?.enabled || parent?.actionType !== "redirect",
        },
        {
          name: "phoneNumber",
          title: "Phone Number",
          type: "string",
          description:
            "Client-approved Australian phone number for the Call Us action.",
          validation: (Rule) => Rule.custom((value) =>
            !value || (typeof value === "string" && australianTelHref(value)) ? true : "Enter an approved Australian phone number."),
          hidden: ({ parent }) =>
            !parent?.enabled || parent?.actionType !== "call",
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
                                  },
                {
                  name: "url",
                  title: "URL/Route",
                  type: "string",
                  description: "Internal route (e.g., '/about') or external URL",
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
                  title: "Menu Image (Right Panel)",
                  type: "image",
                  options: {
                    hotspot: true,
                  },
                  description:
                    "Image shown on the right side of the menu when this link is hovered. Also used in the auto-rotating slideshow when no link is hovered. Upload one image per link to control what appears in the menu.",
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
          validation: (Rule) => Rule.min(1),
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
                          },
            {
              name: "url",
              title: "URL/Route",
              type: "string",
              description: "Internal route (e.g., '/contact') or external URL",
              initialValue: "/contact-us",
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

