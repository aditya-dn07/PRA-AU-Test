import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { getAllBlogs, getFeaturedBlogs, BLOG_CATEGORY_FILTERS } from "@/lib/blogs";
import {
  getBlogsPageData,
  type BlogsBannerSection,
  type BlogCategoryFilterItem,
} from "@/lib/blogs-page";
import BlogCategoryFiltersAndGrid from "@/components/blogs/BlogCategoryFiltersAndGrid";
import BlogsInternalCta from "@/components/blogs/BlogsInternalCta";
import BlogsSidebar from "@/components/blogs/BlogsSidebar";
import BlogsFooterCta from "@/components/blogs/BlogsFooterCta";
import { getSanityImageUrl } from "@/lib/sanity-image";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

// Always fetch fresh data so "Feature this blog" and grid stay in sync
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("blogsSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Blogs | PRA Developments",
    "Read our latest blogs about real estate development, property investment, and more."
  );
}

export default async function BlogsPage() {
  const [allBlogs, featuredBlogs, pageData, seoSettings] = await Promise.all([
    getAllBlogs(),
    getFeaturedBlogs(),
    getBlogsPageData(),
    getPageSEOSettings("blogsSEOSettings"),
  ]);

  const featuredArticles = pageData?.featuredArticlesSection ?? null;

  // Grid shows ALL blogs (no exclusion). Featured block is just a pinned section at the top; same blog can appear in both.
  const seenSlugs = new Set<string>();
  const blogCards = allBlogs.filter((b) => {
    const slug = b.slug ?? "";
    if (!slug || seenSlugs.has(slug)) return false;
    seenSlugs.add(slug);
    return true;
  });

  const banner: BlogsBannerSection | null | undefined = pageData?.bannerSection;
  const breadcrumbLabel = banner?.breadcrumbLabel || "Blogs";
  const bannerBackground =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/blogs/banner-bg.webp";

  // Hero / Intro: edit title & intro in Sanity → Blogs Page → Blogs Page Sections → Banner Section
  const heroTitle =
    banner?.title || "Property & Townhouse Insights for Perth Buyers";
  const heroIntro =
    banner?.introText ||
    "Practical guides, market insights, and buyer education from PRA Developments — focused on Perth, with a strong emphasis on Belmont and surrounding suburbs.";

  // Category filter bar: from Sanity (Blogs Page → Category Filters) or fallback
  const categoryFilters: { label: string; value: string }[] =
    pageData?.categoryFiltersSection?.filters?.length
      ? pageData.categoryFiltersSection.filters.map((f: BlogCategoryFilterItem) => ({
          label: f.label ?? "",
          value: f.value ?? "",
        }))
      : BLOG_CATEGORY_FILTERS.map((f) => ({ label: f.label, value: f.value }));

  // Internal CTA: from Sanity (Blogs Page → Internal CTA Block)
  const internalCta = pageData?.internalCtaSection ?? null;
  // Sidebar: from Sanity (Blogs Page → Blog Sidebar) — desktop: columns, mobile: inline
  const sidebar = pageData?.sidebarSection ?? null;
  // Footer CTA: from Sanity (Blogs Page → Blog Footer CTA)
  const footerCta = pageData?.footerCtaSection ?? null;

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />

      {/* Section 1: Hero / Intro — content and bottom line clearly separated */}
      <section
        className="relative min-h-[36vh] md:min-h-[44vh] w-full bg-cover bg-center bg-no-repeat flex flex-col"
        style={{
          backgroundImage: `url('${bannerBackground}')`,
        }}
      >
        {/* Overlay + main content: centered, with plenty of space above the line */}
        <div className="absolute inset-0 bg-black/40 flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl urw-bold text-white mb-5 md:mb-6 leading-tight">
                {heroTitle}
              </h1>
              <p className="text-white/95 text-lg md:text-xl sentient-light leading-relaxed max-w-3xl mx-auto">
                {heroIntro}
              </p>
            </div>
          </div>

          {/* Bottom strip: divider + breadcrumb — separated from subtitle */}
          <div className="shrink-0 pt-6 md:pt-8 pb-6 md:pb-8 px-4">
            <div className="w-full h-px bg-white/30 mb-4 md:mb-5" />
            <nav className="flex items-center justify-center gap-2 text-white text-sm">
              <Link href="/" className="block relative group">
                <span className="relative z-10">Home</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
              </Link>
              <span className="text-gray-300">/</span>
              <span>{breadcrumbLabel}</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Section 2: Sticky Filters + Featured Articles + Blog Grid */}
      <section className="py-0 px-4 sm:px-6 lg:px-8 bg-white">
        <BlogCategoryFiltersAndGrid
          blogs={blogCards}
          filters={categoryFilters}
          featuredBlogs={featuredBlogs}
          featuredArticles={featuredArticles}
        />
      </section>

      {/* Section 5: Internal CTA Block (mid-page — converts blog traffic into leads) */}
      <BlogsInternalCta data={internalCta} />

      {/* Section 6: Blog Sidebar (desktop) / Inline (mobile) — Popular Articles, Quick Links, Lead Magnet */}
      <BlogsSidebar data={sidebar} />

      {/* Section 8: Blog Footer CTA (strong) — Ready to Buy or Invest, Request Pricing & Availability */}
      <BlogsFooterCta data={footerCta} />

      {/* Bottom spacing */}
      <section className="bg-white pb-16" aria-hidden="true" />
    </>
  );
}
