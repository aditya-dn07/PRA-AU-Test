import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllBlogs, getBlogBySlug, BlogContentBlock, Blog } from "@/lib/blogs";
import type { Metadata } from "next";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import { getSanityImageUrl } from "@/lib/sanity-image";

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
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.co.nz";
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
          const HeadingComponent = item.level === 1 ? 'h1' : item.level === 2 ? 'h2' : 'h3';
          return (
            <HeadingComponent key={index} className={headingClasses[item.level as keyof typeof headingClasses]}>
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

  const allBlogs = await getAllBlogs();
  const currentIndex = allBlogs.findIndex((b) => b.slug === slug);
  const prevBlog =
    currentIndex > 0 ? allBlogs[currentIndex - 1] : null;
  const nextBlog =
    currentIndex >= 0 && currentIndex < allBlogs.length - 1
      ? allBlogs[currentIndex + 1]
      : null;

  return (
    <>
      <PageStructuredData structuredData={blog.seo?.structuredData} />
      <Navbar />
      
      {/* Blog Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blogs" className="hover:text-gray-900 transition-colors">
              Blogs
            </Link>
            <span>/</span>
            <span className="text-gray-900">{blog.title}</span>
          </nav>

          {/* Blog Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-8 urw-bold leading-tight">
            {blog.title}
          </h1>

          {/* Featured Image */}
          <div className="relative h-64 md:h-[500px] overflow-hidden">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {renderContent(blog.content)}
          </div>
        </div>
      </section>

      {/* Previous/Next Navigation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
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
        </div>
      </section>

    </>
  );
}
