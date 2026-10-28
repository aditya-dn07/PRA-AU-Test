import type { SchemaTypeDefinition } from "sanity";
import { RICH_TEXT_FIELDS } from "../../lib/rich-text";

const internalLink = {
  name: "internalLink",
  title: "Internal page",
  type: "object",
  fields: [{
    name: "reference",
    title: "Page",
    type: "reference",
    to: [{ type: "seoAndOtherPages" }, { type: "property" }, { type: "blog" }],
  }],
};

function richField(field: Record<string, any>) {
  return {
    name: `${field.name}Rich`,
    title: `${field.title || field.name} (rich text)`,
    type: "array",
    of: [{
      type: "block",
      styles: [{ title: "Normal", value: "normal" }, { title: "Heading 2", value: "h2" }, { title: "Heading 3", value: "h3" }],
      lists: [{ title: "Bullet", value: "bullet" }, { title: "Numbered", value: "number" }],
      marks: {
        decorators: [{ title: "Bold", value: "strong" }, { title: "Italic", value: "em" }],
        annotations: [{ name: "link", title: "External link", type: "object", fields: [{ name: "href", title: "URL", type: "url" }] }, internalLink],
      },
    }],
  };
}

function extendFields(value: any): any {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(extendFields);
  const result = { ...value };
  if (Array.isArray(value.fields)) {
    result.fields = value.fields.flatMap((field: Record<string, any>) => {
      const original = extendFields(field);
      return field.type === "text" && RICH_TEXT_FIELDS.includes(field.name) &&
        !value.fields.some((sibling: Record<string, any>) => sibling.name === `${field.name}Rich`)
        ? [original, richField(field)] : [original];
    });
  }
  if (Array.isArray(value.of)) result.of = value.of.map(extendFields);
  if (value.type === "block") {
    const annotations = value.marks?.annotations || [];
    result.marks = { ...value.marks, annotations: annotations.some((item: { name: string }) => item.name === "internalLink") ? annotations : [...annotations, internalLink] };
  }
  return result;
}

export function withRichTextFields(schema: SchemaTypeDefinition): SchemaTypeDefinition {
  if (/SEOSettings$/.test(schema.name) || schema.name === "siteSettings") return schema;
  return extendFields(schema);
}
