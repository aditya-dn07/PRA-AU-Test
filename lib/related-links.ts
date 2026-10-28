import { client } from "@/sanity/lib/client";
import { internalReferenceHref } from "@/lib/rich-text";

export interface RelatedPage {
  _id: string;
  title: string;
  href: string;
}

export async function getRelatedLinks(documentType: "property" | "blog" | "seoAndOtherPages", slug: string): Promise<RelatedPage[]> {
  const links = await client.fetch<Array<{
    _id?: string;
    _type?: string;
    title?: string;
    slug?: string;
    isPublished?: boolean;
  }> | null>(`*[_type == $documentType && slug.current == $slug && !(_id in path("drafts.**"))][0].relatedLinks[]->{
    _id, _type, "title": coalesce(title, bannerSection.title, bannerSection.heading),
    "slug": slug.current, isPublished
  }`, { documentType, slug }, { next: { revalidate: 0 } });
  const seen = new Set<string>();
  return (links || []).flatMap((link) => {
    if (!link?._id || link._id.startsWith("drafts.") || !link.title?.trim() || link.isPublished === false) return [];
    const href = internalReferenceHref({ documentType: link._type, slug: link.slug });
    if (!href || seen.has(href)) return [];
    seen.add(href);
    return [{ _id: link._id, title: link.title, href }];
  });
}
