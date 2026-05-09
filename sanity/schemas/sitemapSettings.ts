import { defineField, defineType } from "sanity";

export default defineType({
  name: "sitemapSettings",
  title: "Sitemap Settings",
  type: "document",
  fields: [
    defineField({
      name: "baseUrl",
      title: "Base URL",
      type: "url",
      description:
        "Root URL for the site (e.g. https://pradevelopments.com.au). If empty, NEXT_PUBLIC_SITE_URL, WEBSITE_URL, or VERCEL_URL is used. Non-www is enforced for sitemap URLs.",
      validation: (Rule) =>
        Rule.uri({ scheme: ["http", "https"] }).custom((value) => {
          if (!value) return true;
          try {
            const u = new URL(value);
            if (!u.pathname || u.pathname === "/") return true;
            return "Use the root URL only (no path), e.g. https://example.com";
          } catch {
            return "Enter a valid URL";
          }
        }),
    }),
    defineField({
      name: "staticPages",
      title: "Static Pages",
      type: "array",
      description:
        "Manage static paths in the XML sitemap (e.g. /, /about). When this document exists but the list is empty, no fallback static URLs are added.",
      of: [
        defineField({
          type: "object",
          name: "staticPage",
          title: "Static Page",
          fields: [
            defineField({
              name: "url",
              title: "URL Path",
              type: "string",
              description: "Path starting with /. Example: /about",
              validation: (Rule) =>
                Rule.required().custom((value) => {
                  if (!value) return true;
                  if (!value.startsWith("/")) {
                    return "URL path must start with a leading slash (/).";
                  }
                  return true;
                }),
            }),
            defineField({
              name: "priority",
              title: "Priority",
              type: "number",
              description: "Sitemap priority between 0.0 and 1.0.",
              validation: (Rule) => Rule.min(0).max(1),
            }),
            defineField({
              name: "changeFrequency",
              title: "Change Frequency",
              type: "string",
              options: {
                list: [
                  { title: "Always", value: "always" },
                  { title: "Hourly", value: "hourly" },
                  { title: "Daily", value: "daily" },
                  { title: "Weekly", value: "weekly" },
                  { title: "Monthly", value: "monthly" },
                  { title: "Yearly", value: "yearly" },
                  { title: "Never", value: "never" },
                ],
                layout: "dropdown",
              },
            }),
            defineField({
              name: "lastModified",
              title: "Last Modified",
              type: "datetime",
              description:
                "Managed at runtime. Not intended for manual editing.",
              hidden: true,
              readOnly: true,
            }),
            defineField({
              name: "enabled",
              title: "Include in Sitemap",
              type: "boolean",
              initialValue: true,
            }),
          ],
          preview: {
            select: {
              title: "url",
              enabled: "enabled",
            },
            prepare(selection) {
              const { title, enabled } = selection as {
                title?: string;
                enabled?: boolean;
              };
              return {
                title: title || "(no URL)",
                subtitle:
                  enabled === false
                    ? "Excluded from sitemap"
                    : "Included in sitemap",
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "propertyBasePath",
      title: "Property base path",
      type: "string",
      description: "Default is /properties.",
      initialValue: "/properties",
    }),
    defineField({
      name: "propertyPriority",
      title: "Property page priority",
      type: "number",
      validation: (Rule) => Rule.min(0).max(1),
      initialValue: 0.8,
    }),
    defineField({
      name: "propertyChangeFrequency",
      title: "Property page change frequency",
      type: "string",
      options: {
        list: [
          { title: "Always", value: "always" },
          { title: "Hourly", value: "hourly" },
          { title: "Daily", value: "daily" },
          { title: "Weekly", value: "weekly" },
          { title: "Monthly", value: "monthly" },
          { title: "Yearly", value: "yearly" },
          { title: "Never", value: "never" },
        ],
        layout: "dropdown",
      },
      initialValue: "weekly",
    }),
    defineField({
      name: "blogBasePath",
      title: "Blog base path",
      type: "string",
      initialValue: "/blogs",
    }),
    defineField({
      name: "blogPriority",
      title: "Blog post priority",
      type: "number",
      validation: (Rule) => Rule.min(0).max(1),
      initialValue: 0.7,
    }),
    defineField({
      name: "blogChangeFrequency",
      title: "Blog post change frequency",
      type: "string",
      options: {
        list: [
          { title: "Always", value: "always" },
          { title: "Hourly", value: "hourly" },
          { title: "Daily", value: "daily" },
          { title: "Weekly", value: "weekly" },
          { title: "Monthly", value: "monthly" },
          { title: "Yearly", value: "yearly" },
          { title: "Never", value: "never" },
        ],
        layout: "dropdown",
      },
      initialValue: "monthly",
    }),
    defineField({
      name: "seoPriority",
      title: "SEO page priority",
      type: "number",
      validation: (Rule) => Rule.min(0).max(1),
      initialValue: 0.6,
    }),
    defineField({
      name: "seoChangeFrequency",
      title: "SEO page change frequency",
      type: "string",
      options: {
        list: [
          { title: "Always", value: "always" },
          { title: "Hourly", value: "hourly" },
          { title: "Daily", value: "daily" },
          { title: "Weekly", value: "weekly" },
          { title: "Monthly", value: "monthly" },
          { title: "Yearly", value: "yearly" },
          { title: "Never", value: "never" },
        ],
        layout: "dropdown",
      },
      initialValue: "monthly",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Sitemap Settings",
        subtitle: "XML sitemap URLs and priorities",
      };
    },
  },
});
