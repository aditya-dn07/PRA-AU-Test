import Link from "next/link";
import type { BlogsSidebarSection } from "@/lib/blogs-page";
import { GoArrowRight } from "react-icons/go";

interface BlogsSidebarProps {
  data: BlogsSidebarSection | null;
}

const DEFAULT_POPULAR_TITLE = "Popular Articles";
const DEFAULT_QUICK_LINKS_TITLE = "Quick Links";
const DEFAULT_LEAD_MAGNET_TITLE = "Download First‑Home Buyer Checklist (Perth)";
const DEFAULT_LEAD_MAGNET_BUTTON = "Download Checklist";

const DEFAULT_QUICK_LINKS = [
  { label: "Perth Property Developers", url: "/properties" },
  { label: "Belmont Townhouses", url: "/properties?filter=townhouses" },
  { label: "Off‑the‑Plan Guide", url: "/how-we-build" },
  { label: "First‑Home Buyer Guide", url: "/properties" },
];

function normalizeUrl(url: string | undefined): string {
  if (!url) return "#";
  return url.startsWith("/") ? url : `/${url}`.replace(/\/+/g, "/");
}

export default function BlogsSidebar({ data }: BlogsSidebarProps) {
  const popularTitle = data?.popularArticlesTitle ?? DEFAULT_POPULAR_TITLE;
  const popularArticles = data?.popularArticles ?? [];
  const quickLinksTitle = data?.quickLinksTitle ?? DEFAULT_QUICK_LINKS_TITLE;
  const quickLinks = data?.quickLinks?.length ? data.quickLinks : DEFAULT_QUICK_LINKS;
  const leadMagnetTitle = data?.leadMagnetTitle ?? DEFAULT_LEAD_MAGNET_TITLE;
  const leadMagnetButton = data?.leadMagnetButtonLabel ?? DEFAULT_LEAD_MAGNET_BUTTON;
  const leadMagnetUrl = data?.leadMagnetUrl ?? "#";

  const hasPopular = popularArticles.length > 0;
  const hasQuickLinks = quickLinks.length > 0;
  const hasLeadMagnet = !!leadMagnetTitle;

  if (!hasPopular && !hasQuickLinks && !hasLeadMagnet) {
    return null;
  }

  return (
    <aside
      className="bg-white border-t border-zinc-200 py-12 md:py-16"
      aria-label="Blog sidebar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop: 3 columns — Mobile: stack inline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Popular Articles */}
          {hasPopular && (
            <div className="md:border-r md:border-zinc-200 md:pr-8">
              <h3 className="text-sm tracking-[0.15em] uppercase text-zinc-500 urw-bold mb-4">
                {popularTitle}
              </h3>
              <span className="block h-1 w-12 bg-[#ffcb05] mb-4" />
              <ul className="space-y-3">
                {popularArticles.slice(0, 5).map((item, index) => (
                  <li key={index}>
                    <Link
                      href={normalizeUrl(item.url)}
                      className="text-zinc-800 hover:text-[#ffcb05] sentient-light text-base leading-snug transition-colors line-clamp-2"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick Links */}
          {hasQuickLinks && (
            <div className="md:border-r md:border-zinc-200 md:pr-8">
              <h3 className="text-sm tracking-[0.15em] uppercase text-zinc-500 urw-bold mb-4">
                {quickLinksTitle}
              </h3>
              <span className="block h-1 w-12 bg-[#ffcb05] mb-4" />
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={normalizeUrl(link.url)}
                      className="inline-flex items-center gap-1.5 text-zinc-800 hover:text-[#ffcb05] sentient-light text-base transition-colors group"
                    >
                      {link.label}
                      <GoArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Lead Magnet */}
          {hasLeadMagnet && (
            <div>
              <h3 className="text-sm tracking-[0.15em] uppercase text-zinc-500 urw-bold mb-4">
                Resource
              </h3>
              <span className="block h-1 w-12 bg-[#ffcb05] mb-4" />
              <p className="text-zinc-800 sentient-light text-base mb-4 leading-snug">
                {leadMagnetTitle}
              </p>
              <Link
                href={leadMagnetUrl === "#" ? "#" : normalizeUrl(leadMagnetUrl)}
                className="inline-flex items-center gap-2 bg-[#ffcb05] hover:bg-[#e6b800] text-black font-semibold px-5 py-3 rounded-full transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase"
              >
                {leadMagnetButton}
                <GoArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
