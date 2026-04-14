import { cache } from "react";
import { client } from "@/sanity/lib/client";
import type {
  FAQPageBannerSection,
  FAQPageContentSection,
  FAQPageData,
} from "@/lib/faq-page";
import type { PageSEOSettings } from "@/lib/page-seo";

/**
 * Deduplicate Sanity fetches when both generateMetadata and the page run in the same request.
 * Uses the shared client (CDN unless NEXT_PUBLIC_SANITY_USE_CDN=false) to avoid burning API Request quota.
 */
export const getFAQPageFresh = cache(async function getFAQPageFresh(): Promise<{
  pageData: FAQPageData;
  seoSettings: PageSEOSettings | null;
}> {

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
