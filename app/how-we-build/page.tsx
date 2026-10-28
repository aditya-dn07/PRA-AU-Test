"use client";
import { getRichField } from "@/lib/rich-text";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Testimonials from "@/components/Testimonials";
import HowWeBuildCTA from "@/components/how-we-build/HowWeBuildCTA";
import {
  getHowWeBuildPageData,
  type HowWeBuildBannerSection,
  type HowWeBuildPageData,
  type HowWeBuildPhase,
} from "@/lib/how-we-build-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import RichTextRenderer from "@/components/RichTextRenderer";

export default function HowWeBuildPage() {
  const [activePhase, setActivePhase] = useState(1);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPhaseIndicator, setShowPhaseIndicator] = useState(true);
  const phaseRefs = useRef<(HTMLElement | null)[]>([]);
  const testimonialsRef = useRef<HTMLElement | null>(null);
  const [data, setData] = useState<HowWeBuildPageData | null>(null);
  const [seoSettings, setSeoSettings] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pageData, seoData] = await Promise.all([
          getHowWeBuildPageData(),
          getPageSEOSettings("howWeBuildSEOSettings"),
        ]);
        setData(pageData);
        setSeoSettings(seoData);
      } catch (error) {
        console.error("Failed to fetch How We Build page data:", error);
      }
    };

    fetchData();
  }, []);

  const banner: HowWeBuildBannerSection | null | undefined =
    data?.bannerSection;
  const bannerTitle = banner?.title || "How We Build";
  const breadcrumbLabel = banner?.breadcrumbLabel || "How We Build";
  const bannerBackground =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/howwebuild/banner-bg.webp";

  const buildingProcessHeading =
    data?.buildingProcessSection?.heading ||
    "Our Building Process in Perth";

  const sanityPhases: HowWeBuildPhase[] =
    data?.phasesSection?.phases?.sort(
      (a, b) => (a.phaseNumber || 0) - (b.phaseNumber || 0)
    ) || [];

  const fallbackPhases = [
    {
      id: 1,
      title: "Phase 1: Selecting the Finest Land",
      text: "We begin by picking premium quality land in Perth, ensuring that it meets our high standards. The most important thing we look for when purchasing a land is the potential for it to become more valuable over time for the person who will own it in the future. We also ensure that we choose premium locations so that our homes fit perfectly with their surroundings.",
    },
    {
      id: 2,
      title: "Phase 2: From Ideas to Blueprints",
      text: "At this stage our skilled architects bring their visions to life. They create designs that maximise space and complement the land's beauty, taking into account the local environment and regulations in Perth to ensure your home is not only stunning but also compliant. This phase ensures we're all set before the construction begins.",
    },
    {
      id: 3,
      title: "Phase 3: From Build to Finish",
      text: "Here's where your dream starts to take shape. Our experienced builders and contractors use premium-quality materials to bring the design to life. Our attention to detail ensures that each aspect meets our high standards. Additionally, our interior designers enhance your space's functionality and aesthetics. They create an environment that resonates with your lifestyle.",
    },
    {
      id: 4,
      title: "Phase 4: Inspection and Handover to Happy Owner",
      text: "Before we hand over the keys, we conduct a thorough inspection to ensure everything is perfect. We address any last-minute details and make sure you're satisfied with the result. Once everything is approved, it's time to celebrate as we hand over the keys to your premium-quality home in Perth.",
    },
    {
      id: 5,
      title: "Phase 5: Staying in Touch for Ultimate Customer Satisfaction",
      text: "Our commitment continues even after you move in as we make sure that we are always in touch. Our goal is your long-term happiness and satisfaction. That is why we provide information on maintenance, warranties, and any questions you might have about your new home and stay connected post handover too.",
    },
  ];

  const phases = fallbackPhases.map((fallback) => {
    const phaseFromSanity =
      sanityPhases.find((p) => p.phaseNumber === fallback.id) || null;

    const title = phaseFromSanity?.title || fallback.title;
    const text = phaseFromSanity?.description || fallback.text;

    const sanityImages = phaseFromSanity?.images || [];

    const imagesFromSanity = sanityImages
      .map((img) => getSanityImageUrl(img))
      .filter(Boolean) as string[];

    const fallbackImages: string[] =
      fallback.id === 1
        ? [
            "/howwebuild/phase1/1.webp",
            "/howwebuild/phase1/2.webp",
            "/howwebuild/phase1/3.webp",
          ]
        : fallback.id === 2
          ? [
              "/howwebuild/phase2/1.webp",
              "/howwebuild/phase2/2.webp",
              "/howwebuild/phase2/3.webp",
            ]
          : fallback.id === 3
            ? [
                "/howwebuild/phase3/1.webp",
                "/howwebuild/phase3/2.webp",
                "/howwebuild/phase3/3.webp",
              ]
            : fallback.id === 4
              ? [
                  "/howwebuild/phase4/1.webp",
                  "/howwebuild/phase4/2.webp",
                  "/howwebuild/phase4/3.webp",
                ]
              : ["/howwebuild/phase5/1.webp", "/howwebuild/phase5/2.jpeg"];

    const images = imagesFromSanity.length ? imagesFromSanity : fallbackImages;

    return {
      ...fallback,
      title,
      text,
      images,
    };
  });

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -20% 0px", // Trigger when section is 20% visible
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const phaseId = parseInt(
            entry.target.getAttribute("data-phase") || "1"
          );
          setActivePhase(phaseId);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    // Observe all phase sections
    phaseRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Testimonials visibility observer and scroll-based footer detection
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    let testimonialsVisible = false;

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.target === testimonialsRef.current) {
          testimonialsVisible = entry.isIntersecting;
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    if (testimonialsRef.current) {
      observer.observe(testimonialsRef.current);
    }

    // Check scroll position to detect footer area
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Calculate distance from bottom (footer is typically ~600px tall)
      const distanceFromBottom =
        documentHeight - (scrollPosition + windowHeight);
      const footerThreshold = 800; // Hide phase indicator when within 800px of footer

      const nearFooter = distanceFromBottom < footerThreshold;

      // Hide phase indicator if testimonials are visible OR we're near the footer
      setShowPhaseIndicator(!testimonialsVisible && !nearFooter);
    };

    // Initial check
    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll detection for sticky behavior
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const scrollThreshold = windowHeight * 0.7;
      setIsScrolled(scrollPosition > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Function to scroll to specific phase
  const scrollToPhase = (phaseId: number) => {
    const targetRef = phaseRefs.current[phaseId - 1];
    if (targetRef) {
      const windowHeight = window.innerHeight;
      const bannerHeight =
        window.innerWidth >= 910 ? windowHeight * 0.5 : windowHeight * 0.3;
      const navbarHeight = 80;
      const totalOffset = bannerHeight + navbarHeight;

      const targetPosition = targetRef.offsetTop - totalOffset + 400;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };
  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />

      {/* Banner Section */}
      <section
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`,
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

      {/* Building Process Section */}
      <section className="relative bg-white py-16 px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-6 urw-bold">
            {buildingProcessHeading}
          </h2>
        </div>
      </section>

      {/* Phase Indicator Sidebar - 10% - Hidden on Mobile */}
      {showPhaseIndicator && (
        <div
          className={`hidden lg:block fixed left-0 top-[calc(30vh+80px)] md:top-[calc(50vh+80px)] w-[10%] h-[50vh] bg-white z-50 mt-1 transition-opacity duration-500 ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`flex flex-col justify-center items-center h-full transition-all duration-300 ${
              isScrolled ? "sticky top-2/3 transform -translate-y-2/3" : ""
            }`}
          >
            <div className="space-y-8">
              {phases.map((phase) => (
                <div
                  key={phase.id}
                  onClick={() => scrollToPhase(phase.id)}
                  className={`text-center transition-all duration-300 cursor-pointer ${
                    activePhase === phase.id
                      ? "text-[#96796e] scale-110 font-bold underline"
                      : "text-[#b8a8a8]/80 hover:text-[#b8a8a8] hover:scale-105"
                  }`}
                >
                  <div className="text-lg font-semibold urw-bold tracking-wider">
                    Phase {phase.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area - 90% on Desktop, 100% on Mobile */}
      <div className="lg:ml-[10%] lg:w-[90%] w-full">
        {/* Phase 1 Section - Sticky Text with Scrolling Images */}
        <section
          ref={(el: HTMLElement | null) => {
            phaseRefs.current[0] = el;
          }}
          data-phase="1"
          className="relative bg-white py-16 px-4 lg:px-8"
        >
          <div className="max-w-full">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
              {/* Left Side - 45% - Sticky Text Content */}
              <div className="lg:w-[45%] order-1">
                <div className="sticky top-32 max-w-lg">
                  <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-6 urw-bold">
                    {phases[0]?.title?.replace(/^Phase 1:\s*/, "") || "Phase 1"}
                  </h2>
                  <RichTextRenderer
                    content={(getRichField(phases[0], "text") || phases[0]?.text)}
                    paragraphClassName="text-gray-700 leading-relaxed sentient-light text-base md:text-[22px]"
                  />
                </div>
              </div>

              {/* Right Side - 45% - Scrolling Images */}
              <div className="lg:w-[45%] order-2">
                <div className="flex flex-col gap-6">
                  {phases[0]?.images?.map((src, index) => (
                    <div
                      key={index}
                      className="relative w-full h-64 md:h-[400px] overflow-hidden group"
                    >
                      <Image
                        src={src}
                        alt={`Phase 1 - Selecting the Finest Land - Image ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 2 Section - Sticky Text with Scrolling Images */}
        <section
          ref={(el: HTMLElement | null) => {
            phaseRefs.current[1] = el;
          }}
          data-phase="2"
          className="relative bg-white py-16 px-4 lg:px-8"
        >
          <div className="max-w-full">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
              {/* Left Side - 45% - Sticky Text Content */}
              <div className="lg:w-[45%] order-1">
                <div className="sticky top-32 max-w-lg">
                  <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-6 urw-bold">
                    {phases[1]?.title?.replace(/^Phase 2:\s*/, "") || "Phase 2"}
                  </h2>
                  <RichTextRenderer
                    content={(getRichField(phases[1], "text") || phases[1]?.text)}
                    paragraphClassName="text-gray-700 leading-relaxed sentient-light text-base md:text-[22px]"
                  />
                </div>
              </div>

              {/* Right Side - 45% - Scrolling Images */}
              <div className="lg:w-[45%] order-2">
                <div className="flex flex-col gap-6">
                  {phases[1]?.images?.map((src, index) => (
                    <div
                      key={index}
                      className="relative w-full h-64 md:h-[400px] overflow-hidden group"
                    >
                      <Image
                        src={src}
                        alt={`Phase 2 - From Ideas to Blueprints - Image ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 3 Section - Sticky Text with Scrolling Images */}
        <section
          ref={(el: HTMLElement | null) => {
            phaseRefs.current[2] = el;
          }}
          data-phase="3"
          className="relative bg-white py-16 px-4 lg:px-8"
        >
          <div className="max-w-full">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
              {/* Left Side - 45% - Sticky Text Content */}
              <div className="lg:w-[45%] order-1">
                <div className="sticky top-32 max-w-lg">
                  <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-6 urw-bold">
                    {phases[2]?.title?.replace(/^Phase 3:\s*/, "") || "Phase 3"}
                  </h2>
                  <RichTextRenderer
                    content={(getRichField(phases[2], "text") || phases[2]?.text)}
                    paragraphClassName="text-gray-700 leading-relaxed sentient-light text-base md:text-[22px]"
                  />
                </div>
              </div>

              {/* Right Side - 45% - Scrolling Images */}
              <div className="lg:w-[45%] order-2">
                <div className="flex flex-col gap-6">
                  {phases[2]?.images?.map((src, index) => (
                    <div
                      key={index}
                      className="relative w-full h-64 md:h-[400px] overflow-hidden group"
                    >
                      <Image
                        src={src}
                        alt={`Phase 3 - From Build to Finish - Image ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 4 Section - Sticky Text with Scrolling Images */}
        <section
          ref={(el: HTMLElement | null) => {
            phaseRefs.current[3] = el;
          }}
          data-phase="4"
          className="relative bg-white py-16 px-4 lg:px-8"
        >
          <div className="max-w-full">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
              {/* Left Side - 45% - Sticky Text Content */}
              <div className="lg:w-[45%] order-1">
                <div className="sticky top-32 max-w-lg">
                  <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-6 urw-bold">
                    {phases[3]?.title?.replace(/^Phase 4:\s*/, "") || "Phase 4"}
                  </h2>
                  <RichTextRenderer
                    content={(getRichField(phases[3], "text") || phases[3]?.text)}
                    paragraphClassName="text-gray-700 leading-relaxed sentient-light text-base md:text-[22px]"
                  />
                </div>
              </div>

              {/* Right Side - 45% - Scrolling Images */}
              <div className="lg:w-[45%] order-2">
                <div className="flex flex-col gap-6">
                  {phases[3]?.images?.map((src, index) => (
                    <div
                      key={index}
                      className="relative w-full h-64 md:h-[400px] overflow-hidden group"
                    >
                      <Image
                        src={src}
                        alt={`Phase 4 - Inspection and Handover to Happy Owner - Image ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 5 Section - Sticky Text with Scrolling Images */}
        <section
          ref={(el: HTMLElement | null) => {
            phaseRefs.current[4] = el;
          }}
          data-phase="5"
          className="relative bg-white py-16 px-4 lg:px-8"
        >
          <div className="max-w-full">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
              {/* Left Side - 45% - Sticky Text Content */}
              <div className="lg:w-[45%] order-1">
                <div className="sticky top-32 max-w-lg">
                  <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 mb-6 urw-bold">
                    {phases[4]?.title?.replace(/^Phase 5:\s*/, "") || "Phase 5"}
                  </h2>
                  <RichTextRenderer
                    content={(getRichField(phases[4], "text") || phases[4]?.text)}
                    paragraphClassName="text-gray-700 leading-relaxed sentient-light text-base md:text-[22px]"
                  />
                </div>
              </div>

              {/* Right Side - 45% - Scrolling Images */}
              <div className="lg:w-[45%] order-2">
                <div className="flex flex-col gap-6">
                  {phases[4]?.images?.map((src, index) => (
                    <div
                      key={index}
                      className="relative w-full h-64 md:h-[400px] overflow-hidden group"
                    >
                      <Image
                        src={src}
                        alt={`Phase 5 - Staying in Touch for Ultimate Customer Satisfaction - Image ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Ready to Make the Shift CTA Section — below phases, above testimonials */}
      <HowWeBuildCTA data={data?.ctaSection} />

      <div
        ref={(el: HTMLElement | null) => {
          testimonialsRef.current = el;
        }}
      >
        <Testimonials />
      </div>
    </>
  );
}
