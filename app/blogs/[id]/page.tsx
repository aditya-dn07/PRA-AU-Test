import RelatedPages from "@/components/RelatedPages";
import { getRelatedLinks } from "@/lib/related-links";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";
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
import BlogPortableBody from "@/components/blogs/BlogPortableBody";
import RichTextRenderer from "@/components/RichTextRenderer";
import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, isPlaceholderAustralianPhone, publishedAustralianPhone } from "@/lib/link-url";
import {
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_TWITTER_SITE,
  SITE_NAME,
  SITE_URL,
  canonicalUrl,
} from "@/lib/seo-defaults";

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
  const canonical = canonicalUrl(`/blogs/${blog?.slug || ""}`, seo?.canonicalUrl);
  const ogTitle = seo?.ogTitle || title;
  const ogDescription = seo?.ogDescription || description;
  const ogImageUrl = seo?.ogImage
    ? getSanityImageUrl(seo.ogImage)
    : blog?.image || DEFAULT_SOCIAL_IMAGE.url;
  const ogImageAlt = seo?.ogImageAltText || seo?.ogImage?.alt || blog?.title;
  const blogUrl = canonical || `${SITE_URL}/blogs/${blog?.slug}`;

  return {
    metadataBase: new URL(SITE_URL),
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
      locale: "en_AU",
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
      siteName: SITE_NAME,
    },
    twitter: {
      card:
        (seo?.twitterCardType as "summary" | "summary_large_image" | "app" | "player") ||
        "summary_large_image",
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: ogImageUrl ? [ogImageUrl] : undefined,
      site: seo?.twitterSite || DEFAULT_TWITTER_SITE,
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
          1: "text-4xl md:text-5xl font-bold text-black mb-6 mt-8 urw-bold",
          2: "text-3xl md:text-4xl font-bold text-black mb-5 mt-6 urw-bold",
          3: "text-2xl md:text-3xl font-bold text-black mb-4 mt-6 urw-bold"
        };
        const level = item.level ?? 2;
        const HeadingComponent = level === 1 ? "h2" : level === 2 ? "h2" : "h3";
        return (
          <HeadingComponent key={index} className={headingClasses[(level === 1 ? 1 : level) as keyof typeof headingClasses]}>
            {<RichContent value={getRichField(item, "text")} fallback={item.text} />}
          </HeadingComponent>
        );

      case "paragraph":
        return (
          <p key={index} className="text-zinc-700 text-lg leading-relaxed mb-6 sentient-light">
            {<RichContent value={getRichField(item, "text")} fallback={item.text} />}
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
                className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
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

  const articleUrl = canonicalUrl(`/blogs/${slug}`, blog.seo?.canonicalUrl);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    headline: blog.title,
    description: blog.excerpt,
    image: blog.image ? [new URL(blog.image, SITE_URL).toString()] : undefined,
    mainEntityOfPage: articleUrl,
    datePublished: blog.publishedAt && !Number.isNaN(Date.parse(blog.publishedAt)) ? blog.publishedAt : undefined,
    dateModified: blog._updatedAt && !Number.isNaN(Date.parse(blog._updatedAt)) ? blog._updatedAt : undefined,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    ...(blog.authorBusinessBlock?.companyName ? { author: { "@type": "Organization", name: blog.authorBusinessBlock.companyName } } : {}),
  };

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

  const useRichTextBody = blog.useRichTextBody === true;
  const richBlocks = blog.bodyRichText;
  const hasRichBody =
    Array.isArray(richBlocks) && richBlocks.length > 0;

  const bodyContent =
    useRichTextBody
      ? []
      : blog.content && blog.content.length > 0
        ? blog.content
        : DEFAULT_CONTENT;

  const showArticleSection =
    (useRichTextBody && hasRichBody) ||
    (!useRichTextBody && bodyContent.length > 0);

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
  const hasConclusion = getRichField(conclusion, "body") || (conclusion?.body && conclusion.body.trim().length > 0);
  const conclusionTitle = conclusion?.title ?? "Conclusion";
  const conclusionBody = conclusion?.body?.trim() ?? "";

  const authorBusiness = blog.authorBusinessBlock;
  const authorPhone = isPlaceholderAustralianPhone(authorBusiness?.phone)
    ? AU_GENERAL_ENQUIRY_PHONE
    : publishedAustralianPhone(authorBusiness?.phone);
  const hasAuthorBusiness =
    authorBusiness &&
    (authorBusiness.companyName ||
      authorBusiness.address ||
      authorBusiness.email ||
      authorPhone ||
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
   * 1. Hero      → Blog Post → Title, Main Image
   * 2. Intro    → same post → Excerpt
   * 3. Content  → same post → Toggle “Rich text article body”: Portable Text OR structured Content blocks (Heading, Paragraph, Image)
   * 4. Key Benefits → same post → Why It Matters (title + items)
   * 5. Key Features → same post → Key Features / Checklist
   * 6. Limitations → same post → Limitations / Considerations
   * 7. Tips     → same post → How to Get the Most Value / Tips
   * 8. Conclusion → same post → Conclusion (styled block)
   * 9. Author   → same post → Author / Business Info
   * 10. Related Links → same post → Related Blog Links
   * 11. Internal CTA / Footer CTA → Blogs Page settings
   */

  const relatedPages = await getRelatedLinks("blog", slug);

  return (
    <>
      <script type="application/ld+json" id="article-schema" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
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
          className="py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Intro"
        >
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {getRichField(blog, "excerpt") ? <RichTextRenderer content={getRichField(blog, "excerpt")} paragraphClassName="text-zinc-700 text-lg md:text-xl leading-relaxed sentient-light" /> : introParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-zinc-700 text-lg md:text-xl leading-relaxed sentient-light"
                >
                  {paragraph.trim()}
                </p>
              ))}
            </div>
            <div className="mt-6 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      ) : (
        <div className="bg-white px-4">
          <div className="max-w-4xl mx-auto h-px bg-zinc-200" aria-hidden="true" />
        </div>
      )}

      {/* 4. Article Content — rich text (Portable Text) or structured blocks, depending on Blog Post toggle */}
      {showArticleSection && (
        <section
          className="py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Article content"
        >
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {useRichTextBody && hasRichBody ? (
                <BlogPortableBody blocks={richBlocks ?? []} />
              ) : (
                renderContent(bodyContent)
              )}
            </div>
            <div className="mt-6 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 5. Why It Matters / Key Benefits — from Blog Post → Key Benefits Section (image left, text right) */}
      {hasKeyBenefits && (
        <section
          className="py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Why it matters"
        >
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 urw-bold">
              {keyBenefitsTitle}
            </h2>
            <div className="space-y-8 md:space-y-12">
              {keyBenefits!.items!.map((item: BlogKeyBenefitItem, idx: number) => {
                const imgSrc =
                  item.image || KEY_BENEFIT_IMAGE_FALLBACK;
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center"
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
                        <h3 className="text-2xl md:text-3xl font-bold text-black urw-bold">
                          {item.heading}
                        </h3>
                      )}
                      <p className="text-zinc-700 text-lg leading-relaxed sentient-light">
                        {<RichContent value={getRichField(item, "text")} fallback={item.text} />}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 6. Key Features / Checklist / Examples — from Blog Post → Key Features Section (H3 + points, alternating layout) */}
      {hasKeyFeatures && (
        <section
          className="py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Key features"
        >
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 urw-bold">
              {keyFeaturesTitle}
            </h2>
            <div className="space-y-8 md:space-y-12">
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
                    <h3 className="text-xl md:text-2xl font-bold text-black urw-bold uppercase tracking-wide">
                      {item.heading}
                    </h3>
                    {item.description && (
                      <RichTextRenderer
                        content={item.description}
                        paragraphClassName="text-zinc-700 text-lg leading-relaxed sentient-light"
                      />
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
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center"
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
            <div className="mt-8 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 7. Limitations / Considerations — from Blog Post → Limitations Section (accordion blocks) */}
      {hasLimitations && (
        <section
          className="py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-white"
          aria-label="Limitations and considerations"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4 urw-bold">
              {limitationsTitle}
            </h2>
            {<RichContent value={getRichField(limitations, "intro")} fallback={limitations?.intro && limitations.intro.trim() && (
              <p
                className="text-lg md:text-xl mb-8 sentient-light"
                style={{ color: "#b91c1c" }}
              >
                {limitations.intro.trim()}
              </p>
            )} />}
            <BlogLimitationsAccordion items={limitations!.items!} />
            <div className="mt-8 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 8. How to Get the Most Value / Tips — from Blog Post → Tips Section (card grid, same style as Why Choose Us) */}
      {hasTips && (
        <section
          className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-gray-100"
          aria-label="Tips to get the most value"
        >
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 urw-bold text-center">
              {tipsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    <h3 className="text-xl md:text-2xl font-bold text-black mb-3 urw-bold">
                      {item.title}
                    </h3>
                    <RichTextRenderer
                      content={item.description}
                      paragraphClassName="text-base md:text-lg text-zinc-700 leading-relaxed sentient-light"
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-8 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* 9. Conclusion — from Blog Post → Conclusion Section (styled block: light green bg, left green accent); rendered last */}
      {<RichContent value={getRichField(conclusion, "body")} fallback={hasConclusion && (
        <section
          className="py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-white"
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
                <RichContent value={getRichField(conclusion, "body")} fallback={conclusionBody} />
              </p>
            </div>
            <div className="mt-8 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )} />}

      {/* 10. Author / Business Info Block — from Blog Post → Author Business Block */}
      {hasAuthorBusiness && (
        <section
          className="py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-gray-50"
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
                {authorPhone && (
                  <a
                    href={australianTelHref(authorPhone)}
                    className="text-zinc-700 hover:text-[#ffcb05] transition-colors"
                  >
                    {authorPhone}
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
            <div className="mt-8 h-px bg-zinc-200" aria-hidden="true" />
          </div>
        </section>
      )}

      {/* Internal CTA — from Blogs Page → Internal CTA Block */}
      <BlogsInternalCta data={internalCta} />

      {/* Footer CTA — from Blogs Page → Blog Footer CTA */}
      <BlogsFooterCta data={footerCta} />

      {/* Previous/Next Navigation */}
      <section
        className="py-10 md:py-12 px-4 sm:px-6 lg:px-8 bg-gray-50"
        aria-label="More blogs"
      >
        <div className="max-w-4xl mx-auto">
          {(prevBlog || nextBlog) && (
            <h2 className="mb-6 text-3xl text-zinc-700 urw-bold md:text-4xl">Read more</h2>
          )}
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
                      className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2 urw-bold uppercase tracking-wide">
                      Previous Blog
                    </div>
                    <h3 className="text-xl font-bold text-black mb-2 urw-bold group-hover:text-yellow-600 transition-colors">
                      {prevBlog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {<RichContent value={getRichField(prevBlog, "excerpt")} fallback={prevBlog.excerpt} />}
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
                      className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2 urw-bold uppercase tracking-wide">
                      Next Blog
                    </div>
                    <h3 className="text-xl font-bold text-black mb-2 urw-bold group-hover:text-yellow-600 transition-colors">
                      {nextBlog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {<RichContent value={getRichField(nextBlog, "excerpt")} fallback={nextBlog.excerpt} />}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div></div>
            )}
          </div>

          {/* Back to Blogs */}
          <div className="text-center mt-8">
            <Link
              href="/blogs"
              className="inline-block bg-[#ffcb05] text-black px-8 py-3 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-sm tracking-wide uppercase"
            >
              Back to All Blogs
            </Link>
          </div>

          {/* 11. Related Blog Links — from Blog Post → Related Blog Links (vertical list) */}
          {hasRelatedLinks && (
            <div className="mt-10">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-6 urw-bold">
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

          <RelatedPages links={relatedPages} />
    </>
  );
}
