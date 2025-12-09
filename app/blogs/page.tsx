import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import { getAllBlogs } from "@/lib/blogs";
import { getBlogsPageData, type BlogsBannerSection } from "@/lib/blogs-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("blogsSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Blogs | PRA Developments",
    "Read our latest blogs about real estate development, property investment, and more."
  );
}

export default async function BlogsPage() {
  const [blogCards, pageData, seoSettings] = await Promise.all([
    getAllBlogs(),
    getBlogsPageData(),
    getPageSEOSettings("blogsSEOSettings"),
  ]);

  const banner: BlogsBannerSection | null | undefined = pageData?.bannerSection;
  const bannerTitle = banner?.title || "Our Blogs";
  const breadcrumbLabel = banner?.breadcrumbLabel || "Blogs";
  const bannerBackground =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/blogs/banner-bg.webp";

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {bannerTitle}
          </h1>
        </div>
        
        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>
          
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Blogs Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {blogCards.map((blog) => (
              <div
                key={blog.slug}
                className="bg-white overflow-hidden group"
              >
                {/* Blog Image */}
                <div className="relative h-64 md:h-96 overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Blog Content */}
                <div className="py-6 px-0">
                  {/* Blog Title */}
                  <h3 className="text-xl md:text-2xl font-bold mb-4 urw-bold leading-tight" style={{ color: '#303030' }}>
                    {blog.title}
                  </h3>

                  {/* Blog Excerpt */}
                  <p className="text-zinc-700 text-lg mb-6 line-clamp-3 sentient-light">
                    {blog.excerpt}
                  </p>

                  {/* Read More Link */}
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-zinc-700 hover:text-zinc-900 transition-colors sentient-bold text-base border-b border-zinc-700 hover:border-zinc-900"
                    style={{ borderBottomWidth: '0.5px' }}
                  >
                    Read More
                    <GoArrowRight className="text-amber-800" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
