import type { PortableTextBlock } from "sanity";

export const RICH_TEXT_FIELDS = [
  "content", "text", "excerpt", "intro", "body", "introText", "bodyText",
  "subtitle", "answer", "subheadline", "copy", "introParagraph", "closingParagraph",
  "sectionDescription", "featuredClosing", "sectionIntro", "panelText", "subheading",
  "closingText", "leftBody", "rightBody", "firstHomeBuyerDescription",
  "investorDescription", "townhousesDescription", "housesDescription", "availabilityNote",
  "quickAnswerAnswer",
];

export function getRichField(value: unknown, field: string): PortableTextBlock[] | undefined {
  if (!value || typeof value !== "object") return undefined;
  const rich = (value as Record<string, unknown>)[`${field}Rich`];
  return Array.isArray(rich) && rich.length > 0 ? rich as PortableTextBlock[] : undefined;
}

// Add optional siblings beside the existing fields without changing their projections.
export function withRichTextProjection(query: string): string {
  for (const field of RICH_TEXT_FIELDS) {
    if (query.includes(`${field}Rich`)) continue;
    const pattern = new RegExp(`(^|[\\s,{])(${field})(?=\\s*[,}])`, "g");
    query = query.replace(pattern, `$1$2Rich[]{..., markDefs[]{...,
      _type == "internalLink" => {"slug": reference->slug.current, "documentType": reference->_type}
    }}, $2`);
  }
  return query.replace(/markDefs\[\]\s*\{\s*\.\.\.\s*\}/g, 'markDefs[]{..., _type == "internalLink" => {"slug": reference->slug.current, "documentType": reference->_type}}');
}

export function internalReferenceHref(value: { slug?: string; documentType?: string }): string | undefined {
  if (!value.slug || value.slug.includes("/") || value.slug.startsWith(".")) return undefined;
  const slug = encodeURIComponent(value.slug);
  if (value.documentType === "blog") return `/blogs/${slug}`;
  if (value.documentType === "property") return `/properties/${slug}`;
  if (value.documentType === "seoAndOtherPages") return `/${slug}`;
  return undefined;
}
