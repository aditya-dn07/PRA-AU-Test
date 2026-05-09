import { defineField, defineType } from "sanity";

/** Embedded video (YouTube / Vimeo URL). Renders as a responsive iframe on the site. */
export const blogBodyVideo = defineType({
  name: "blogBodyVideo",
  title: "Video embed",
  type: "object",
  fields: [
    defineField({
      name: "url",
      title: "Video URL",
      type: "url",
      description: "Paste a YouTube or Vimeo page URL (watch link or share link).",
      validation: (Rule) => Rule.required().uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
  preview: {
    select: { url: "url", caption: "caption" },
    prepare({ url, caption }: { url?: string; caption?: string }) {
      return {
        title: caption || "Video",
        subtitle: url || "",
      };
    },
  },
});

/** Simple data table: each row has the same number of cells (enforce in Studio by consistency). */
export const blogBodyTable = defineType({
  name: "blogBodyTable",
  title: "Table",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Table title (optional)",
      type: "string",
    }),
    defineField({
      name: "hasHeaderRow",
      title: "First row is a header",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "rows",
      title: "Rows",
      type: "array",
      validation: (Rule) => Rule.min(1),
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "cells",
              title: "Cells (one per column)",
              type: "array",
              of: [{ type: "string" }],
              validation: (Rule) => Rule.min(1),
            }),
          ],
          preview: {
            select: { cells: "cells" },
            prepare({ cells }: { cells?: string[] }) {
              const c = cells || [];
              return {
                title: c.length ? c.join(" · ") : "Empty row",
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: "title", rows: "rows" },
    prepare({
      title,
      rows,
    }: {
      title?: string;
      rows?: { cells?: string[] }[];
    }) {
      const n = rows?.length ?? 0;
      return {
        title: title || "Table",
        subtitle: `${n} row${n === 1 ? "" : "s"}`,
      };
    },
  },
});

export const blogBodyCallout = defineType({
  name: "blogBodyCallout",
  title: "Callout",
  type: "object",
  fields: [
    defineField({
      name: "tone",
      title: "Style",
      type: "string",
      options: {
        list: [
          { title: "Info", value: "info" },
          { title: "Tip", value: "tip" },
          { title: "Note", value: "note" },
          { title: "Warning", value: "warning" },
        ],
        layout: "radio",
      },
      initialValue: "info",
    }),
    defineField({
      name: "text",
      title: "Text",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { tone: "tone", text: "text" },
    prepare({ tone, text }: { tone?: string; text?: string }) {
      const t = text?.trim() || "";
      return {
        title: `${tone || "info"} — ${t.slice(0, 50)}${t.length > 50 ? "…" : ""}`,
      };
    },
  },
});

export const blogBodyDivider = defineType({
  name: "blogBodyDivider",
  title: "Divider",
  type: "object",
  fields: [
    defineField({
      name: "ariaLabel",
      title: "Accessibility label (optional)",
      type: "string",
      description: "Optional text for screen readers (the divider is visual only on the site).",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Divider (horizontal rule)" };
    },
  },
});

export const blogBodyCodeBlock = defineType({
  name: "blogBodyCodeBlock",
  title: "Code block",
  type: "object",
  fields: [
    defineField({
      name: "language",
      title: "Language label (optional)",
      type: "string",
      description: "e.g. tsx, json, bash — for display only.",
    }),
    defineField({
      name: "code",
      title: "Code",
      type: "text",
      rows: 12,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { language: "language", code: "code" },
    prepare({ language, code }: { language?: string; code?: string }) {
      const c = code?.trim() || "";
      return {
        title: language ? `Code (${language})` : "Code block",
        subtitle: c.slice(0, 60) + (c.length > 60 ? "…" : ""),
      };
    },
  },
});
