import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getAllBlogs,
  getBlogBySlug,
  BlogContentBlock,
  Blog,
  BlogKeyBenefitItem,
  BlogKeyFeatureItem,
  BlogTipItem,
} from "@/lib/blogs";
import { getBlogsPageData } from "@/lib/blogs-page";
import type { Metadata } from "next";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import { getSanityImageUrl } from "@/lib/sanity-image";
import BlogsInternalCta from "@/components/blogs/BlogsInternalCta";
import BlogsFooterCta from "@/components/blogs/BlogsFooterCta";
import BlogLimitationsAccordion from "@/components/blogs/BlogLimitationsAccordion";

/**
 * Convert blog SEO settings to Next.js Metadata format
 */
function convertBlogSEOToMetadata(
  blog: Blog | null,
  fallbackTitle?: string,
  fallbackDescription?: string
): Metadata {
  const seo = blog?.seo;
  const title = seo?.metaTitle || fallbackTitle || blog?.title;
  const description = seo?.metaDescription || fallbackDescription || blog?.excerpt;
  const canonical = seo?.canonicalUrl;
  const ogTitle = seo?.ogTitle || title;
  const ogDescription = seo?.ogDescription || description;
  const ogImageUrl = seo?.ogImage 
    ? getSanityImageUrl(seo.ogImage) 
    : blog?.image;
  const ogImageAlt = seo?.ogImageAltText || seo?.ogImage?.alt || blog?.title;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";
  const blogUrl = canonical || `${baseUrl}/blogs/${blog?.slug}`;

  return {
    metadataBase: new URL(baseUrl),
    title: title || undefined,
    description: description || undefined,
    alternates: canonical
      ? {
          canonical,
        }
      : {
          canonical: blogUrl,
        },
    robots: {
      index: seo?.robotsIndex === "index" || seo?.robotsIndex === undefined,
      follow: seo?.robotsFollow === "follow" || seo?.robotsFollow === undefined,
    },
    openGraph: {
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              alt: ogImageAlt || undefined,
              width: 1200,
              height: 630,
            },
          ]
        : undefined,
      url: blogUrl,
      type: "article",
      siteName: "PR Developments",
    },
    twitter: {
      card:
        (seo?.twitterCardType as "summary" | "summary_large_image" | "app" | "player") ||
        "summary_large_image",
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: ogImageUrl ? [ogImageUrl] : undefined,
      site: seo?.twitterSite || undefined,
      creator: seo?.twitterCreator || undefined,
    },
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.id;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  return convertBlogSEOToMetadata(blog, blog.title, blog.excerpt);
}

const renderContent = (content: BlogContentBlock[]) => {
    return content.map((item, index) => {
      switch (item.type) {
        case "heading":
          const headingClasses = {
            1: "text-4xl md:text-5xl font-bold text-zinc-700 mb-8 mt-12 urw-bold",
            2: "text-3xl md:text-4xl font-bold text-zinc-700 mb-6 mt-10 urw-bold",
            3: "text-2xl md:text-3xl font-bold text-zinc-700 mb-4 mt-8 urw-bold"
          };
          const level = item.level ?? 2;
          const HeadingComponent = level === 1 ? "h2" : level === 2 ? "h2" : "h3";
          return (
            <HeadingComponent key={index} className={headingClasses[(level === 1 ? 1 : level) as keyof typeof headingClasses]}>
              {item.text}
            </HeadingComponent>
          );
        
        case "paragraph":
          return (
            <p key={index} className="text-zinc-700 text-lg leading-relaxed mb-6 sentient-light">
              {item.text}
            </p>
          );
        
        case "image":
          return (
            <div key={index} className="my-8">
              <div className="relative h-64 md:h-96 overflow-hidden rounded-lg">
                <Image
                  src={item.src || ""}
                  alt={item.alt || ""}
                  fill
                  className="object-cover"
                />
              </div>
              {item.caption && (
                <p className="text-sm text-gray-600 mt-3 text-center italic">
                  {item.caption}
                </p>
              )}
            </div>
          );
        
        default:
          return null;
      }
    });
  };

export default async function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.id;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const [allBlogs, blogsPageData] = await Promise.all([
    getAllBlogs(),
    getBlogsPageData(),
  ]);

  const currentIndex = allBlogs.findIndex((b) => b.slug === slug);
  const prevBlog =
    currentIndex > 0 ? allBlogs[currentIndex - 1] : null;
  const nextBlog =
    currentIndex >= 0 && currentIndex < allBlogs.length - 1
      ? allBlogs[currentIndex + 1]
      : null;

  const internalCta = blogsPageData?.internalCtaSection ?? null;
  const footerCta = blogsPageData?.footerCtaSection ?? null;

  // Fallbacks when Sanity has no content (so layout is visible)
  const HERO_IMAGE_FALLBACK = "/blogs/banner-bg.webp";
  const KEY_BENEFIT_IMAGE_FALLBACK = "/blogs/banner-bg.webp";
  const heroImage = blog.image || HERO_IMAGE_FALLBACK;
  const displayTitle = blog.title || "Blog Post";

  const DEFAULT_INTRO = [
    "This post covers practical guidance for Perth and Belmont buyers. Whether you're a first-home buyer or looking to invest, understanding your options helps you make confident decisions.",
    "In this article we outline the key points, benefits and what to consider — so you can see the value before diving into the details.",
  ];

  const DEFAULT_CONTENT: BlogContentBlock[] = [
    { type: "heading", level: 2, text: "What is a Luxury Bedroom Space?" },
    {
      type: "paragraph",
      text: "A luxury bedroom space is more than a place to sleep — it's a retreat that balances comfort, quality finishes and smart layout. For Perth and Belmont buyers, it often means generous proportions, good natural light and finishes that stand the test of time without constant upkeep.",
    },
    {
      type: "paragraph",
      text: "Unlike a basic bedroom that only fits a bed and a wardrobe, a well-designed bedroom can include a reading nook, better storage and a layout that suits your routine. In this article we look at what to expect from a luxury bedroom in a new build and why it matters for resale and day-to-day living.",
    },
    { type: "heading", level: 2, text: "Why this matters for buyers" },
    {
      type: "paragraph",
      text: "Choosing the right property or development in Perth and Belmont comes down to clarity on pricing, timelines and what's included. Our team works with buyers every day to explain options and match them with the right project.",
    },
    { type: "heading", level: 2, text: "What to consider" },
    {
      type: "paragraph",
      text: "Location, floor plan, inclusions and settlement dates all play a part. We recommend visiting display homes, reviewing documentation and asking questions early — so there are no surprises down the track.",
    },
  ];

  // Intro/hook: excerpt as one or more paragraphs, or dummy intro when empty
  const introParagraphs =
    blog.excerpt && blog.excerpt.trim()
      ? blog.excerpt.split(/\n\n+/).filter((p) => p.trim())
      : DEFAULT_INTRO;

  const bodyContent =
    blog.content && blog.content.length > 0 ? blog.content : DEFAULT_CONTENT;

  // Section 4: "What is [Topic]?" — first heading + following blocks until next heading
  const splitFirstSection = (blocks: BlogContentBlock[]) => {
    if (blocks.length === 0) return { firstSection: [], rest: [] };
    const first = blocks[0];
    if (first.type !== "heading") return { firstSection: [], rest: blocks };
    let i = 1;
    while (i < blocks.length && blocks[i].type !== "heading") i++;
    return { firstSection: blocks.slice(0, i), rest: blocks.slice(i) };
  };
  const { firstSection, rest } = splitFirstSection(bodyContent);

  const keyBenefits = blog.keyBenefitsSection;
  const hasKeyBenefits =
    keyBenefits?.items && keyBenefits.items.length > 0;
  const keyBenefitsTitle = keyBenefits?.title ?? "Why It Matters";

  const keyFeatures = blog.keyFeaturesSection;
  const hasKeyFeatures =
    keyFeatures?.items && keyFeatures.items.length > 0;
  const keyFeaturesTitle = keyFeatures?.title ?? "Key Features";

  const limitations = blog.limitationsSection;
  const hasLimitations =
    limitations?.items && limitations.items.length > 0;
  const limitationsTitle = limitations?.title ?? "Considerations Before You Decide";

  const tips = blog.tipsSection;
  const hasTips = tips?.items && tips.items.length > 0;
  const tipsTitle = tips?.title ?? "Tips to Maximize Your Design";

  const conclusion = blog.conclusionSection;
  const hasConclusion = conclusion?.body && conclusion.body.trim().length > 0;
  const conclusionTitle = conclusion?.title ?? "Conclusion";
  const conclusionBody = conclusion?.body?.trim() ?? "";

  const authorBusiness = blog.authorBusinessBlock;
  const hasAuthorBusiness =
    authorBusiness &&
    (authorBusiness.companyName ||
      authorBusiness.address ||
      authorBusiness.email ||
      authorBusiness.phone ||
      authorBusiness.servicesLinkUrl);

  const relatedLinks = (blog.relatedBlogLinks ?? []).filter(
    (link) => link?.slug && link.slug !== slug
  );
  const hasRelatedLinks = relatedLinks.length > 0;

  // Default icons for tips (same as Why Choose Us) when no icon in Sanity
  const TIPS_ICON_FALLBACKS = [
    "/homepage/whychooseus/1.svg",
    "/homepage/whychooseus/2.svg",
    "/homepage/whychooseus/3.svg",
    "/homepage/whychooseus/4.svg",
    "/homepage/whychooseus/5.svg",
    "/homepage/whychooseus/6.svg",
  ];

  /*
   * Blog internal page sections (edit in Sanity):
   * 1. Hero      → Blogs Page → Blog Posts → [this post] → Title, Main Image
   * 2. Intro    → same post → Excerpt
   * 3. Section 4 + rest → same post → Content (add blocks: Heading, Paragraph, Image)
   * 4. Section 5 → same post → Why It Matters / Key Benefits (title + items with image left, text right)
   * 5. Section 6 → same post → Key Features / Checklist (H3 subsections, bullet points, alternating image/text)
   * 6. Section 7 → same post → Limitations / Considerations (H2, intro, accordion blocks)
   * 7. Section 8 → same post → How to Get the Most Value / Tips (card grid: icon, title, description)
   * 8. Section 9 → same post → Conclusion (styled block: heading + body)
   * 9. Section 10 → same post → Author / Business Info (company name, address, email, phone, services link)
   * 10. Section 11 → same post → Related Blog Links (vertical list of links to other posts)
   * 11. Internal CTA / Footer CTA → Blogs Page → Internal CTA Block, Blog Footer CTA
   */

  return (
    <>
      <PageStructuredData structuredData={blog.seo?.structuredData} />
      <Navbar />

      {/* 1. Blog Title / Hero — from Blog Post: Title, Main Image */}
      <section
        className="relative w-full min-h-[40vh] md:min-h-[50vh] flex flex-col justify-end"
        aria-label="Blog hero"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50 z-[1]" />
        </div>
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-8 pt-24">
          <div className="max-w-4xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-white/80 mb-4">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blogs" className="hover:text-white transition-colors">
                Blogs
              </Link>
              <span>/</span>
              <span className="text-white truncate max-w-[200px] sm:max-w-none">
                {displayTitle}
              </span>
            </nav>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white urw-bold leading-tight">
              {displayTitle}
            </h1>
          </div>
        </div>
      </section>

      {/* 3. Intro / Hook — from Blog Post: Excerpt */}
      {introParagraphs.length > 0 ? (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Intro"
        >
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {introParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-zinc-700 text-lg md:text-xl leading-relaxed sentient-light"
                >
                  {paragraph.trim()}
                </p>
              ))}
            </div>
            <div className="mt-8 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      ) : (
        <div className="bg-white px-4">
          <div className="max-w-4xl mx-auto h-px bg-zinc-200" aria-hidden="true" />
        </div>
      )}

      {/* 4. What is [Topic]? — from Blog Post Content (first heading + following blocks) */}
      {firstSection.length > 0 && (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="What is this topic"
        >
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {renderContent(firstSection)}
            </div>
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 5. Why It Matters / Key Benefits — from Blog Post → Key Benefits Section (image left, text right) */}
      {hasKeyBenefits && (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Why it matters"
        >
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 mb-10 urw-bold">
              {keyBenefitsTitle}
            </h2>
            <div className="space-y-12 md:space-y-16">
              {keyBenefits!.items!.map((item: BlogKeyBenefitItem, idx: number) => {
                const imgSrc =
                  item.image || KEY_BENEFIT_IMAGE_FALLBACK;
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center"
                  >
                    <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-lg">
                      <Image
                        src={imgSrc}
                        alt={item.heading || "Benefit"}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="space-y-4">
                      {item.heading && (
                        <h3
                          className="text-2xl md:text-3xl font-bold urw-bold"
                          style={{ color: "#ffcb05" }}
                        >
                          {item.heading}
                        </h3>
                      )}
                      <p className="text-zinc-700 text-lg leading-relaxed sentient-light">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 6. Key Features / Checklist / Examples — from Blog Post → Key Features Section (H3 + points, alternating layout) */}
      {hasKeyFeatures && (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Key features"
        >
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 mb-10 urw-bold">
              {keyFeaturesTitle}
            </h2>
            <div className="space-y-12 md:space-y-16">
              {keyFeatures!.items!.map((item: BlogKeyFeatureItem, idx: number) => {
                const imgSrc = item.image || KEY_BENEFIT_IMAGE_FALLBACK;
                const imageLeft = idx % 2 === 0;
                const imageBlock = (
                  <div
                    key={`${idx}-img`}
                    className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-lg"
                  >
                    <Image
                      src={imgSrc}
                      alt={item.heading || "Feature"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                );
                const textBlock = (
                  <div key={`${idx}-text`} className="space-y-4">
                    <h3 className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold uppercase tracking-wide">
                      {item.heading}
                    </h3>
                    {item.description && (
                      <p className="text-zinc-700 text-lg leading-relaxed sentient-light">
                        {item.description}
                      </p>
                    )}
                    {item.points && item.points.length > 0 && (
                      <ul className="list-disc list-inside space-y-2 text-zinc-700 text-lg sentient-light">
                        {item.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center"
                  >
                    {imageLeft ? (
                      <>
                        {imageBlock}
                        {textBlock}
                      </>
                    ) : (
                      <>
                        {textBlock}
                        {imageBlock}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 7. Limitations / Considerations — from Blog Post → Limitations Section (accordion blocks) */}
      {hasLimitations && (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Limitations and considerations"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 mb-4 urw-bold">
              {limitationsTitle}
            </h2>
            {limitations?.intro && limitations.intro.trim() && (
              <p
                className="text-lg md:text-xl mb-8 sentient-light"
                style={{ color: "#b91c1c" }}
              >
                {limitations.intro.trim()}
              </p>
            )}
            <BlogLimitationsAccordion items={limitations!.items!} />
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 8. How to Get the Most Value / Tips — from Blog Post → Tips Section (card grid, same style as Why Choose Us) */}
      {hasTips && (
        <section
          className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gray-100"
          aria-label="Tips to get the most value"
        >
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 mb-10 urw-bold text-center">
              {tipsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tips!.items!.map((item: BlogTipItem, idx: number) => {
                const iconSrc =
                  item.icon || TIPS_ICON_FALLBACKS[idx % TIPS_ICON_FALLBACKS.length];
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
                  >
                    <div className="flex justify-center mb-4">
                      <Image
                        src={iconSrc}
                        alt=""
                        width={64}
                        height={64}
                        className="w-16 h-16 object-contain"
                      />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-zinc-700 mb-3 urw-bold">
                      {item.title}
                    </h3>
                    <p className="text-base md:text-lg text-zinc-700 leading-relaxed sentient-light">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* Rest of article — from Blog Post Content (remaining headings, paragraphs, images); before Conclusion so conclusion is last */}
      {rest.length > 0 && (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Article body"
        >
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {renderContent(rest)}
            </div>
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 9. Conclusion — from Blog Post → Conclusion Section (styled block: light green bg, left green accent); rendered last */}
      {hasConclusion && (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Conclusion"
        >
          <div className="max-w-4xl mx-auto">
            <div
              className="rounded-lg overflow-hidden border-l-4 pl-6 pr-6 py-6"
              style={{
                backgroundColor: "#e8f5e9",
                borderLeftColor: "#4CAF50",
              }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 mb-4 urw-bold">
                {conclusionTitle}
              </h2>
              <p className="text-zinc-700 text-lg leading-relaxed sentient-light">
                {conclusionBody}
              </p>
            </div>
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 10. Author / Business Info Block — from Blog Post → Author Business Block */}
      {hasAuthorBusiness && (
        <section
          className="py-8 md:py-10 px-4 sm:px-6 lg:px-8 bg-gray-50"
          aria-label="Author or business info"
        >
          <div className="max-w-4xl mx-auto">
            <div className="rounded-lg border border-zinc-200 bg-white p-6 md:p-8 shadow-sm">
              {authorBusiness!.companyName && (
                <h3 className="text-xl md:text-2xl font-bold text-zinc-800 mb-4 urw-bold">
                  {authorBusiness.companyName}
                </h3>
              )}
              {authorBusiness!.address && (
                <p className="text-zinc-700 text-lg leading-relaxed sentient-light mb-3 whitespace-pre-line">
                  {authorBusiness.address}
                </p>
              )}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg sentient-light">
                {authorBusiness!.email && (
                  <a
                    href={`mailto:${authorBusiness.email}`}
                    className="text-zinc-700 hover:text-[#ffcb05] transition-colors"
                  >
                    {authorBusiness.email}
                  </a>
                )}
                {authorBusiness!.phone && (
                  <a
                    href={`tel:${authorBusiness.phone.replace(/\s/g, "")}`}
                    className="text-zinc-700 hover:text-[#ffcb05] transition-colors"
                  >
                    {authorBusiness.phone}
                  </a>
                )}
              </div>
              {authorBusiness!.servicesLinkUrl && (
                <div className="mt-6">
                  <Link
                    href={authorBusiness.servicesLinkUrl}
                    className="inline-block bg-[#ffcb05] text-black px-6 py-2.5 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-sm tracking-wide uppercase"
                  >
                    {authorBusiness.servicesLinkLabel || "View Our Services"}
                  </Link>
                </div>
              )}
            </div>
            <div className="mt-10 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* Internal CTA — from Blogs Page → Internal CTA Block */}
      <BlogsInternalCta data={internalCta} />

      {/* Footer CTA — from Blogs Page → Blog Footer CTA */}
      <BlogsFooterCta data={footerCta} />

      {/* Previous/Next Navigation */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50"
        aria-label="More blogs"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Previous Blog */}
            {prevBlog ? (
              <Link href={`/blogs/${prevBlog.slug}`} className="group">
                <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={prevBlog.image}
                      alt={prevBlog.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2 urw-bold uppercase tracking-wide">
                      Previous Blog
                    </div>
                    <h3 className="text-xl font-bold text-zinc-700 mb-2 urw-bold group-hover:text-yellow-600 transition-colors">
                      {prevBlog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {prevBlog.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div></div>
            )}

            {/* Next Blog */}
            {nextBlog ? (
              <Link href={`/blogs/${nextBlog.slug}`} className="group">
                <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={nextBlog.image}
                      alt={nextBlog.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2 urw-bold uppercase tracking-wide">
                      Next Blog
                    </div>
                    <h3 className="text-xl font-bold text-zinc-700 mb-2 urw-bold group-hover:text-yellow-600 transition-colors">
                      {nextBlog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {nextBlog.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div></div>
            )}
          </div>

          {/* Back to Blogs */}
          <div className="text-center mt-12">
            <Link
              href="/blogs"
              className="inline-block bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition-colors urw-bold text-sm tracking-wide uppercase"
            >
              Back to All Blogs
            </Link>
          </div>

          {/* 11. Related Blog Links — from Blog Post → Related Blog Links (vertical list) */}
          {hasRelatedLinks && (
            <div className="mt-16">
              <h2 className="text-xl md:text-2xl font-bold text-zinc-700 mb-6 urw-bold">
                Related Blog Links
              </h2>
              <div className="bg-white rounded-lg border border-zinc-200 overflow-hidden shadow-sm">
                <ul className="divide-y divide-zinc-200">
                  {relatedLinks.map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={`/blogs/${link.slug}`}
                        className="block px-4 py-4 md:px-6 md:py-4 text-zinc-800 text-lg sentient-light hover:bg-zinc-50 hover:text-[#ffcb05] transition-colors"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

    </>
  );
}
