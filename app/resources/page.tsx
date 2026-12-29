"use client";

import { getNewZealandWalkthroughLabel } from "@/lib/walkthroughs";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getResourcesPageData,
  type ResourcesBannerSection,
  type ResourcesContentSection,
  type ResourceCard,
} from "@/lib/resources-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export default function ResourcesPage() {
  const [data, setData] = useState<{
    bannerSection: ResourcesBannerSection | null;
    contentSection: ResourcesContentSection | null;
  } | null>(null);
  const [seoSettings, setSeoSettings] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pageData, seoData] = await Promise.all([
          getResourcesPageData(),
          getPageSEOSettings("resourcesSEOSettings"),
        ]);
        setData({
          bannerSection: pageData?.bannerSection || null,
          contentSection: pageData?.contentSection || null,
        });
        setSeoSettings(seoData);
      } catch (error) {
        console.error("Failed to fetch Resources page data:", error);
      }
    };

    fetchData();
  }, []);

  const banner: ResourcesBannerSection | null | undefined = data?.bannerSection;
  const bannerTitle = banner?.title || "Resources";
  const breadcrumbLabel = banner?.breadcrumbLabel || "Resources";
  const bannerBackground =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/resources/banner-bg.webp";

  const sanityCards: ResourceCard[] = data?.contentSection?.resourceCards || [];

  const fallbackCards: ResourceCard[] = [
    {
      title: "How We Build",
      backgroundImage: {
        asset: { url: "/resources/howwebuild.webp" },
      } as any,
      linkType: "single",
      singleLink: {
        url: "/how-we-build",
        linkText: "Know More",
        openInNewTab: false,
      },
    },
    {
      title: "Sell Your Land",
      backgroundImage: {
        asset: { url: "/resources/sellyourland.webp" },
      } as any,
      linkType: "single",
      singleLink: {
        url: "/sell-your-land",
        linkText: "Know More",
        openInNewTab: false,
      },
    },
    {
      title: "Work With Us",
      backgroundImage: {
        asset: { url: "/resources/workwithus.webp" },
      } as any,
      linkType: "single",
      singleLink: {
        url: "/work-with-us",
        linkText: "Know More",
        openInNewTab: false,
      },
    },
    {
      title: "Blogs",
      backgroundImage: {
        asset: { url: "/resources/blogs.webp" },
      } as any,
      linkType: "single",
      singleLink: {
        url: "/blogs",
        linkText: "Know More",
        openInNewTab: false,
      },
    },
    {
      title: "3D Walkthroughs",
      backgroundImage: {
        asset: { url: "/resources/3dwalkthrough.webp" },
      } as any,
      linkType: "multiple",
      multipleLinks: [
        {
          url: "https://my.matterport.com/show/?m=yVPBMRAT1pq",
          linkText: "2 Bed Unit",
        },
        {
          url: "https://my.matterport.com/show/?m=anh1aChEsKx",
          linkText: "3 Bed Unit",
        },
      ],
    },
    {
      title: "Media",
      backgroundImage: {
        asset: { url: "/resources/media.webp" },
      } as any,
      linkType: "single",
      singleLink: {
        url: "/media",
        linkText: "Know More",
        openInNewTab: false,
      },
    },
  ];

  const preferredOrder = fallbackCards.map(({ title }) => title?.trim().toLowerCase());
  const rank = (card: ResourceCard) => {
    const index = preferredOrder.indexOf(card.title?.trim().toLowerCase());
    return index === -1 ? preferredOrder.length : index;
  };
  const cards = [...(sanityCards.length ? sanityCards : fallbackCards)].sort((left, right) => rank(left) - rank(right));

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[18rem] md:h-[26rem] w-full bg-cover bg-center bg-no-repeat"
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
          <nav aria-label="Breadcrumb" className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {cards.map((card, index) => {
              const fallback = fallbackCards.find(({ title }) => title?.trim().toLowerCase() === card.title?.trim().toLowerCase());
              const bgImage =
                (card.backgroundImage &&
                  getSanityImageUrl(card.backgroundImage)) ||
                (fallback?.backgroundImage &&
                  getSanityImageUrl(fallback.backgroundImage)) ||
                "/resources/howwebuild.webp";

              const title = card.title || fallback?.title || "";
              const linkType = card.linkType || fallback?.linkType || "single";
              const links = card.multipleLinks?.length ? card.multipleLinks : fallback?.multipleLinks ?? [];
              const singleLink = card.singleLink?.url ? card.singleLink : fallback?.singleLink;
              const hasNewZealandWalkthrough = linkType === "multiple"
                ? links.some(({ url }) => getNewZealandWalkthroughLabel(url))
                : Boolean(getNewZealandWalkthroughLabel(singleLink?.url));

              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-5 sm:p-8 border border-gray-100 min-h-[23rem] flex flex-col items-center justify-center relative bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url('${bgImage}')` }}
                >
              <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
              <h3 className="text-4xl md:text-6xl font-bold text-white urw-bold mb-8 text-center relative z-10">
                    {title}
              </h3>
              {hasNewZealandWalkthrough && <p className="relative z-10 mb-4 text-center text-white">New Zealand project walkthroughs</p>}
                  {linkType === "multiple" ? (
              <div className="relative z-10 flex flex-wrap justify-center gap-3">
                      {links.map((link, linkIndex) => (
                <Link 
                          key={linkIndex}
                          href={link.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-[#ffcb05] transition-colors urw-bold text-sm tracking-wide uppercase text-center"
                >
                          {getNewZealandWalkthroughLabel(link.url) ?? link.linkText}
                </Link>
                      ))}
              </div>
                  ) : (
              <Link 
                      href={
                        card.singleLink?.url ||
                        fallback?.singleLink?.url ||
                        "#"
                      }
                      target={
                        card.singleLink?.openInNewTab ||
                        fallback?.singleLink?.openInNewTab
                          ? "_blank"
                          : "_self"
                      }
                      rel={
                        card.singleLink?.openInNewTab ||
                        fallback?.singleLink?.openInNewTab
                          ? "noopener noreferrer"
                          : undefined
                      }
                className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-[#ffcb05] transition-colors urw-bold text-sm tracking-wide uppercase relative z-10"
              >
                      {getNewZealandWalkthroughLabel(singleLink?.url) ||
                        card.singleLink?.linkText ||
                        fallback?.singleLink?.linkText ||
                        "Know More"}
              </Link>
                  )}
            </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}
