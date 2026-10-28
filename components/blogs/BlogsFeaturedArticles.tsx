import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { FeaturedArticleDisplay } from "@/lib/blogs-page";

interface BlogsFeaturedArticlesProps {
  title: string;
  articles: FeaturedArticleDisplay[];
}

const FALLBACK_IMAGE = "/blogs/banner-bg.webp";

function getArticleImageUrl(
  image: FeaturedArticleDisplay["image"]
): string {
  if (!image) return FALLBACK_IMAGE;
  if (typeof image === "string") return image;
  return getSanityImageUrl(image) ?? FALLBACK_IMAGE;
}

export default function BlogsFeaturedArticles({
  title,
  articles,
}: BlogsFeaturedArticlesProps) {
  if (!articles?.length) return null;

  return (
    <section className="max-w-7xl mx-auto py-10 md:py-14">
      <div className="mb-8">
        <span className="text-xs tracking-[0.2em] uppercase text-zinc-500 urw-bold">
          Pinned
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 urw-bold mt-1">
          {title}
        </h2>
        <span className="block h-1 w-20 bg-[#ffcb05] mt-2" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {articles.slice(0, 6).map((article, index) => {
          const href = article.url?.startsWith("/") ? article.url : `/${article.url ?? ""}`.replace(/\/+/g, "/");
          const imageUrl = getArticleImageUrl(article.image);

          return (
            <Link
              key={index}
              href={href}
              className="group block bg-white rounded-lg overflow-hidden border border-zinc-200 hover:border-[#ffcb05] hover:shadow-lg transition-all duration-300 h-full flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden">
                <Image
                  src={imageUrl}
                  alt={article.title ?? ""}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
              <div className="p-5 md:p-6 flex-1 flex flex-col">
                <h3 className="text-lg md:text-xl font-bold text-zinc-800 urw-bold leading-tight mb-2 group-hover:text-[#ffcb05] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                {<RichContent value={getRichField(article, "excerpt")} fallback={article.excerpt && (
                  <p className="text-zinc-600 text-sm md:text-base sentient-light line-clamp-2 mb-4 flex-1">
                    {article.excerpt}
                  </p>
                )} />}
                <span className="inline-flex items-center gap-2 text-zinc-700 group-hover:text-[#ffcb05] transition-colors sentient-bold text-sm">
                  Read article
                  <GoArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
