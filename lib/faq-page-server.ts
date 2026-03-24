import { cache } from "react";
import { createClient } from "next-sanity";
import type {
  FAQPageBannerSection,
  FAQPageContentSection,
  FAQPageData,
} from "@/lib/faq-page";
import type { PageSEOSettings } from "@/lib/page-seo";

/**
 * Sanity client that skips the CDN so published edits show up immediately
 * in production. The default app client uses useCdn: true in production,
 * which caches reads and delays CMS updates.
 */
function createFreshSanityClient() {
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
    apiVersion: "2024-01-01",
    useCdn: false,
    perspective: "published",
  });
}

/**
 * Deduplicate Sanity fetches when both generateMetadata and the page run in the same request.
 */
export const getFAQPageFresh = cache(async function getFAQPageFresh(): Promise<{
  pageData: FAQPageData;
  seoSettings: PageSEOSettings | null;
}> {
  const client = createFreshSanityClient();

  const [bannerData, contentData, seoData] = await Promise.all([
    client.fetch<FAQPageBannerSection | null>(
      `*[_type == "faqPageBannerSection"][0]{
        title,
        backgroundImage{ asset->{ _id, _ref, url } },
        breadcrumbLabel
      }`
    ),
    client.fetch<FAQPageContentSection | null>(
      `*[_type == "faqPageContentSection"][0]{
        mainHeading,
        faqs,
        ctaSection
      }`
    ),
    client.fetch<PageSEOSettings | null>(
      `*[_type == "faqPageSEOSettings" && _id == "faqPageSEOSettings"][0]{
        metaTitle,
        metaDescription,
        canonicalUrl,
        ogTitle,
        ogDescription,
        ogImage{ asset->{ _id, _ref, url }, alt },
        ogImageAltText,
        twitterCardType,
        twitterSite,
        twitterCreator,
        robotsIndex,
        robotsFollow,
        structuredData
      }`
    ),
  ]);

  return {
    pageData: {
      bannerSection: bannerData || null,
      contentSection: contentData || null,
    },
    seoSettings: seoData,
  };
});
