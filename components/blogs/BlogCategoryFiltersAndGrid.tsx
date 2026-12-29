"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import type { BlogSummary } from "@/lib/blogs";
import type { BlogFeaturedArticleItem, FeaturedArticleDisplay } from "@/lib/blogs-page";
import BlogsFeaturedArticles from "./BlogsFeaturedArticles";

const POSTS_PER_PAGE = 12;

interface FilterOption {
  label: string;
  value: string;
}

interface FeaturedArticlesData {
  title?: string;
  articles?: BlogFeaturedArticleItem[];
}

interface BlogCategoryFiltersAndGridProps {
  blogs: BlogSummary[];
  filters: FilterOption[];
  /** Featured blogs from blog documents (Feature this blog). When set, used for the featured block and excluded from grid. */
  featuredBlogs?: BlogSummary[] | null;
  /** Manual featured articles (Blogs Page → Featured Articles). Used only when featuredBlogs is empty. */
  featuredArticles?: FeaturedArticlesData | null;
}

function getCategoryLabel(categoryValue: string | undefined, filters: FilterOption[]): string | null {
  if (!categoryValue) return null;
  const found = filters.find((f) => f.value === categoryValue);
  return found?.label ?? null;
}

function featuredBlogsToDisplayItems(featuredBlogs: BlogSummary[]): FeaturedArticleDisplay[] {
  return featuredBlogs.map((b) => ({
    title: b.title,
    url: `/blogs/${b.slug ?? ""}`,
    excerpt: b.excerpt,
      excerptRich: getRichField(b, "excerpt"),
    image: b.image ?? undefined,
  }));
}

export default function BlogCategoryFiltersAndGrid({
  blogs,
  filters,
  featuredBlogs,
  featuredArticles,
}: BlogCategoryFiltersAndGridProps) {
  const featuredBlogsList: BlogSummary[] = Array.isArray(featuredBlogs)
    ? featuredBlogs
    : [];
  const hasFeaturedBlogs = featuredBlogsList.length > 0;
  const featuredItems: FeaturedArticleDisplay[] = hasFeaturedBlogs
    ? featuredBlogsToDisplayItems(featuredBlogsList)
    : featuredArticles?.articles?.length
      ? featuredArticles.articles.map((a) => ({
          title: a.title,
          url: a.url,
          excerpt: a.excerpt,
      excerptRich: getRichField(a, "excerpt"),
          image: a.image,
        }))
      : [];
  const featuredTitle =
    hasFeaturedBlogs
      ? "Featured Articles"
      : featuredArticles?.title ?? "Featured Articles";
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = useMemo(() => {
    if (!selectedCategory) return blogs;
    return blogs.filter((blog) => blog.category === selectedCategory);
  }, [blogs, selectedCategory]);

  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);
  const paginatedBlogs = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredBlogs.slice(start, start + POSTS_PER_PAGE);
  }, [filteredBlogs, currentPage]);

  // Reset to page 1 when category changes
  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setCurrentPage(1);
  };

  return (
    <>
      {/* Sticky Filter Bar — filters only, not separate indexable pages. Edit in Sanity: Blogs Page → Category Filters */}
      <div className="sticky top-0 z-20 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto py-6 px-6 md:px-8">
          <div className="mb-4">
            <span className="text-xs tracking-[0.2em] uppercase text-zinc-500 urw-bold">
              Filter
            </span>
            <span className="block h-1 w-16 bg-[#ffcb05] mt-1.5" />
          </div>
          <nav
            className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide md:flex-wrap"
            aria-label="Filter blogs by category"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {filters.map(({ label, value }) => {
              const isActive = selectedCategory === value;
              return (
                <button
                  key={value ? value : `all-${label}`}
                  type="button"
                  onClick={() => handleCategoryChange(value ?? "")}
                  className={`
                    shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-colors border-2
                    urw-bold whitespace-nowrap
                    ${
                      isActive
                        ? "bg-[#ffcb05] border-[#ffcb05] text-zinc-900 hover:bg-[#e6b800] hover:border-[#e6b800]"
                        : "bg-white border-zinc-300 text-zinc-700 hover:border-[#ffcb05] hover:bg-[#ffcb05]/10"
                    }
                  `}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Featured / Pinned Articles (from "Feature this blog" or manual Featured Articles) */}
      {featuredItems.length > 0 ? (
        <BlogsFeaturedArticles
          title={featuredTitle}
          articles={featuredItems}
        />
      ) : null}

      {/* Section 4: Blog Listing Grid (main content) — 12 posts per page */}
      <div className="max-w-7xl mx-auto pt-10 md:pt-12">
        <div className="mb-6">
          <span className="text-xs tracking-[0.2em] uppercase text-zinc-500 urw-bold">
            All posts
          </span>
          <span className="block h-1 w-16 bg-[#ffcb05] mt-1.5" />
        </div>

        {filteredBlogs.length === 0 ? (
          <p className="text-zinc-500 text-center py-12 sentient-light">
            No articles in this category yet.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {paginatedBlogs.map((blog) => {
                const categoryLabel = getCategoryLabel(blog.category, filters);
                return (
                  <article
                    key={blog.slug}
                    className="bg-white overflow-hidden group rounded-lg border border-zinc-200 hover:border-zinc-300 hover:shadow-md transition-all duration-300 flex flex-col"
                  >
                    <Link href={`/blogs/${blog.slug}`} className="block flex-1 flex flex-col">
                      <div className="relative aspect-[3/2] overflow-hidden">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        {categoryLabel && (
                          <span className="text-xs tracking-[0.1em] uppercase text-zinc-500 urw-bold mb-2 inline-block">
                            {categoryLabel}
                          </span>
                        )}
                        <h2 className="text-lg md:text-xl font-bold text-zinc-800 urw-bold leading-tight mb-2 line-clamp-2 group-hover:text-[#ffcb05] transition-colors">
                          {blog.title}
                        </h2>
                        {<RichContent value={getRichField(blog, "excerpt")} fallback={blog.excerpt && (
                          <p className="text-zinc-600 text-sm md:text-base sentient-light line-clamp-3 mb-4">
                            {blog.excerpt}
                          </p>
                        )} />}
                        <span className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#ffcb05] px-5 text-sm text-black urw-bold transition-colors group-hover:bg-[#e6b800]">
                          Read more
                          <GoArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <nav
                className="mt-10 flex items-center justify-center gap-2"
                aria-label="Blog list pagination"
              >
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg border border-zinc-300 text-zinc-700 urw-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-50 hover:border-[#ffcb05] transition-colors"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-sm text-zinc-600 sentient-light">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg border border-zinc-300 text-zinc-700 urw-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-50 hover:border-[#ffcb05] transition-colors"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </>
  );
}
