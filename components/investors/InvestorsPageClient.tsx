"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import InvestmentOpportunitiesSection from "./InvestmentOpportunitiesSection";
import WhyInvestSection from "./WhyInvestSection";
import HowItWorksSection from "./HowItWorksSection";
import WhoInvestmentForSection from "./WhoInvestmentForSection";
import DevelopmentApproachSection from "./DevelopmentApproachSection";
import RiskManagementSection from "./RiskManagementSection";
import BuildValueSection from "./BuildValueSection";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import type { FAQSectionData } from "@/lib/faq-section";
import type { TestimonialsSectionData } from "@/lib/testimonials-section";
import type {
  InvestorsPageData,
  InvestorsBannerSection,
  InvestorsHeroSection,
} from "@/lib/investors-page";

interface InvestorsPageClientProps {
  data: InvestorsPageData | null;
  testimonialsData?: TestimonialsSectionData | null;
}

const DEFAULT_FAQ_ITEMS = [
  {
    question: "Is this suitable for first-time investors?",
    answer:
      "Yes. Our structured process and clear communication make investing accessible, even for first-time buyers.",
  },
  {
    question: "Where does PRA Developments build?",
    answer:
      "We focus on Perth and surrounding areas with strong demand drivers and long-term growth potential.",
  },
  {
    question: "What is the typical investment timeline?",
    answer:
      "Timelines vary by project, but we clearly outline expected stages before commitment.",
  },
  {
    question: "Do I need prior development experience?",
    answer:
      "No. We manage the development process while keeping you informed at every stage.",
  },
  {
    question: "How are investors updated during construction?",
    answer:
      "We provide regular build updates and milestone notifications throughout the project lifecycle.",
  },
];

const DEFAULT_HERO: InvestorsHeroSection = {
  tagline: "INVEST WITH CONFIDENCE",
  heading: "Looking to Invest in Property?",
  body: [
    "Smart property investment starts with choosing the right development partner.",
    "At PRA Developments, we work closely with investors to deliver high-quality residential developments designed for long-term value, strong rental demand, and sustainable growth. From site selection to project delivery, our team manages the entire process, giving investors clarity, confidence, and peace of mind at every stage.",
  ].join("\n\n"),
  ctaText: "Contact Us",
  ctaLink: "/contact-us",
  secondaryCtaText: "Download our Investors Guide",
  secondaryCtaLink: "/resources",
};

export default function InvestorsPageClient({
  data,
  testimonialsData,
}: InvestorsPageClientProps) {
  const banner: InvestorsBannerSection | null | undefined = data?.bannerSection;
  const breadcrumbLabel = banner?.breadcrumbLabel ?? "Investors";

  const hero: InvestorsHeroSection | null | undefined = data?.heroSection;
  const tagline = hero?.tagline ?? DEFAULT_HERO.tagline;
  const heading = hero?.heading ?? DEFAULT_HERO.heading;
  const body = hero?.body ?? DEFAULT_HERO.body;
  const ctaText = hero?.ctaText ?? DEFAULT_HERO.ctaText;
  const ctaLink = hero?.ctaLink ?? DEFAULT_HERO.ctaLink;
  const secondaryCtaText = hero?.secondaryCtaText ?? DEFAULT_HERO.secondaryCtaText;
  const secondaryCtaLink = hero?.secondaryCtaLink ?? DEFAULT_HERO.secondaryCtaLink;

  return (
    <>
      <Navbar />

      {/* Hero Section – dark gray, tagline + heading + body + CTAs (reference layout) */}
      <section className="relative bg-[#2a2a2a] text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-12 md:pt-16 pb-12 md:pb-16">
          {/* Tagline with yellow underline */}
          <div className="mb-4 md:mb-6">
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] urw-bold text-white">
              {tagline}
            </span>
            <div className="h-[3px] w-16 md:w-20 bg-[#ffcb05] mt-1.5" />
          </div>

          {/* Main heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold urw-bold text-white leading-tight mb-6 md:mb-8 max-w-4xl">
            {heading}
          </h1>

          {/* Separator line */}
          <div className="h-px w-full max-w-2xl bg-white/30 mb-6 md:mb-8" />

          {/* Body paragraph(s) */}
          <div className="max-w-3xl">
            <p className="text-base md:text-lg text-white/95 sentient-light leading-relaxed whitespace-pre-line">
              {<RichContent value={getRichField(hero, "body")} fallback={body} />}
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-4 md:gap-6">
            {ctaText && (
              <Link
                href={ctaLink || "/contact-us"}
                className="inline-flex items-center gap-2 bg-[#ffcb05] text-black px-6 py-3.5 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase"
              >
                <span>👉</span>
                {ctaText}
              </Link>
            )}
            {secondaryCtaText && (
              <Link
                href={secondaryCtaLink || "#"}
                className="inline-flex items-center text-white/90 hover:text-[#ffcb05] transition-colors sentient-light text-base md:text-lg underline underline-offset-2"
              >
                {secondaryCtaText}
              </Link>
            )}
          </div>
        </div>

        {/* Bottom: divider + breadcrumb */}
        <div className="border-t border-white/20 pt-6 pb-8">
          <nav className="flex items-center justify-center space-x-2 text-white/80 text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#ffcb05] transition-all duration-300 group-hover:w-full" />
            </Link>
            <span className="text-white/50">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Investment Opportunities & Property Search + form */}
      <InvestmentOpportunitiesSection data={data?.opportunitiesSection} />

      {/* Why Invest in New Developments */}
      <WhyInvestSection data={data?.whyInvestSection} />

      {/* How It Works – 5 steps */}
      <HowItWorksSection data={data?.howItWorksSection} />

      {/* Ready to Explore + Who This Investment Is For */}
      <WhoInvestmentForSection data={data?.whoInvestmentForSection} />

      {/* Our Development Approach – two-column text + image */}
      <DevelopmentApproachSection data={data?.developmentApproachSection} />

      {/* Risk Management & Transparency */}
      <RiskManagementSection data={data?.riskManagementSection} />

      {/* 1. FAQ – from Sanity or defaults, with background + side image */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url('/homepage/featuredproperties/house1.webp')",
            }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-14 items-start py-12 md:py-16">
            <div>
              <FAQ
            initialData={
              ((): FAQSectionData | undefined => {
                const section = data?.investorsFAQSection;
                const items =
                  section?.items?.length ?
                    section.items.filter(
                      (i): i is { question: string; answer: string
  answerRich?: import("sanity").PortableTextBlock[]; } =>
                        Boolean(i.question && i.answer),
                    )
                  : DEFAULT_FAQ_ITEMS;
                return {
                  title:
                    section?.title || "Frequently Asked Questions",
                  showAllFAQs: false,
                  customFAQs: items,
                };
              })()
            }
          />
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-md hidden lg:block">
              <Image
                src="/homepage/featuredproperties/house1.webp"
                alt="PRA Developments property"
                fill
                className="object-cover"
                sizes="320px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What Our Partners Say – reuse existing Testimonials section, with background image */}
      <section className="relative bg-[#f9fbfd] overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-full max-w-lg opacity-[0.09] pointer-events-none bg-cover bg-center" style={{ backgroundImage: "url('/homepage/welcome/house2.webp')" }} />
        <div className="relative z-10">
          <Testimonials
            initialData={{
              title: "What Our Partners Say",
              testimonials:
                testimonialsData?.testimonials &&
                testimonialsData.testimonials.length > 0
                  ? testimonialsData.testimonials
                  : undefined,
            }}
          />
        </div>
      </section>

      {/* 3. Let's Build Value Together – final CTA + optional image */}
      <BuildValueSection data={data?.buildValueSection} />
    </>
  );
}
