"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import FAQ from "@/components/FAQ";
import { getSanityImageUrl } from "@/lib/sanity-image";
import {
  extractTextFromBlocks,
  type WarrantiesGuaranteesPageData,
} from "@/lib/warranties-guarantees-page";

const DEFAULT_H1 = "Townhouse Warranties & Guarantees in Perth";
const DEFAULT_SUBTITLE =
  "Understand the warranties and guarantees that protect your investment when buying a new townhouse in Perth.";
const DEFAULT_INTRO =
  "At PRA Developments, we believe buyers should have clarity, confidence, and peace of mind when purchasing a ready-made townhouse.";
const DEFAULT_QUICK_ANSWER_LABEL = "Quick Answer (AI Summary: Critical)";
const DEFAULT_QUICK_QUESTION =
  "Do new townhouses in Perth come with warranties?";
const DEFAULT_QUICK_ANSWER =
  "Yes. New townhouses in Perth are covered by statutory building warranties, including structural and workmanship protections, as required under Western Australian building regulations. Buyers of ready-made townhouses receive these warranties at settlement.";
const DEFAULT_SECTIONS = [
  {
    heading: "Why Warranties Matter When Buying a Townhouse",
    intro: "Buying property is a long-term investment. Warranties ensure:",
    items: [
      "Protection against structural defects",
      "Accountability for workmanship quality",
      "Reduced financial risk after settlement",
      "Confidence in construction standards",
    ],
    closing:
      "Strong warranties are especially important for buyers purchasing newly completed homes.",
  },
  {
    heading: "Statutory Building Warranties in Western Australia",
    intro:
      "In Western Australia, new residential properties must meet strict legal standards.",
    introRest: ["These typically include:"],
    items: [
      "Structural warranty covering major defects",
      "Workmanship guarantees for building quality",
      "Compliance with WA building regulations",
      "Mandatory insurance coverage (where applicable)",
    ],
    closing:
      "These protections transfer to the buyer upon settlement.",
  },
  {
    heading: "What Is Not Covered?",
    intro: "Understanding exclusions is just as important.",
    introRest: ["Warranties generally do not cover:"],
    items: [
      "General wear and tear",
      "Damage caused by misuse or neglect",
      "Cosmetic issues identified after handover",
      "Alterations made by the owner",
    ],
    closing:
      "Buyers should review documentation carefully at settlement.",
  },
  {
    heading: "Warranties for Ready-Made Townhouses",
    intro: "Ready-made townhouses offer a major advantage:",
    introRest: [] as string[],
    items: [
      "Warranties commence immediately",
      "No uncertainty around construction quality",
      "Full inspection before purchase",
      "Clear documentation provided at settlement",
    ],
    closing:
      "This makes ready-built homes a lower-risk option compared to off-the-plan purchases.",
  },
  {
    heading: "Developer Guarantees vs Legal Warranties",
    intro: "It's important to understand the difference.",
    introRest: [] as string[],
    items: [] as string[],
    closing: "",
  },
  {
    heading: "PRA Developments' Commitment to Quality",
    intro:
      "PRA Developments delivers townhouses built to meet or exceed Western Australian building standards.",
    introRest: ["Our approach includes:"],
    items: [
      "Licensed builders and qualified trades",
      "Independent inspections during construction",
      "Transparent handover documentation",
      "Clear warranty information provided to buyers",
    ],
    closing: "",
  },
  {
    heading: "What Buyers Receive at Settlement",
    intro: "At settlement, buyers typically receive:",
    introRest: [] as string[],
    items: [
      "Warranty certificates",
      "Compliance documentation",
      "Appliance manuals (where applicable)",
      "Defects reporting process information",
    ],
    closing:
      "This ensures a smooth transition into ownership.",
  },
  {
    heading: "How to Make a Warranty Claim",
    intro: "While rarely needed, knowing the process is important:",
    introRest: [] as string[],
    items: [
      "Identify the issue",
      "Review warranty documentation",
      "Notify the relevant party within required timeframes",
      "Allow inspection and rectification",
    ],
    closing: "Clear documentation simplifies this process.",
  },
  {
    heading: "Common Buyer Questions About Warranties",
    intro: "",
    introRest: [] as string[],
    items: [] as string[],
    closing: "",
  },
];

const SECTION_6_LEGAL_ITEMS = [
  "Required by WA law",
  "Automatically apply to new builds",
  "Enforceable regardless of developer",
];
const SECTION_6_DEVELOPER_ITEMS = [
  "Offered in addition to legal requirements",
  "Reflect the builder's confidence in quality",
  "May include extended defect support",
];

const SECTION_10_QA = [
  {
    q: "Are warranties transferable if I sell the townhouse?",
    a: "Yes. Statutory warranties generally transfer to subsequent owners within the coverage period.",
  },
  {
    q: "Do townhouses have different warranties to houses?",
    a: "No. Townhouses are covered under the same residential building warranty framework.",
  },
  {
    q: "Should I still get an independent inspection?",
    a: "Yes. Independent inspections are always recommended before settlement.",
  },
];

const DEFAULT_FAQ_ITEMS = [
  {
    id: 1,
    question: "Do all new townhouses in Perth include warranties?",
    answer:
      "Yes. New residential properties must comply with WA building warranty requirements.",
  },
  {
    id: 2,
    question: "When do warranties start?",
    answer:
      "Warranties typically commence from practical completion or settlement.",
  },
  {
    id: 3,
    question: "Are appliances covered separately?",
    answer:
      "Yes. Appliances usually come with manufacturer warranties.",
  },
];

const DEFAULT_CTA = {
  heading: "Buy with Confidence in Perth",
  text: "Understanding warranties is a key step in buying a new townhouse. Our team is happy to walk you through what's included and answer any questions before you commit.",
  buttons: [
    { label: "View Townhouses for Sale", url: "/properties" },
    { label: "Download Warranty Information", url: "/resources" },
    { label: "Contact Us", url: "/contact-us" },
  ],
};

const TRUST_STRIP_ITEMS = [
  {
    icon: "shield",
    label: "Statutory warranties",
  },
  {
    icon: "check",
    label: "Quality assured",
  },
  {
    icon: "document",
    label: "Peace of mind",
  },
];

interface TrustStripItem {
  icon: string;
  label: string;
}

interface WarrantyQuestionItem {
  question: string;
  answer: string;
  answerRich?: import("sanity").PortableTextBlock[];
}

interface WarrantiesGuaranteesPageClientProps {
  data: WarrantiesGuaranteesPageData | null;
}

function TrustIcon({ name }: { name: string }) {
  if (name === "shield") {
    return (
      <svg
        className="h-8 w-8 text-[#ffcb05]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg
        className="h-8 w-8 text-[#ffcb05]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    );
  }
  return (
    <svg
      className="h-8 w-8 text-[#ffcb05]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  );
}

export default function WarrantiesGuaranteesPageClient({
  data,
}: WarrantiesGuaranteesPageClientProps) {
  const section1Ref = useRef<HTMLElement>(null);
  const section2Ref = useRef<HTMLElement>(null);
  const section3Ref = useRef<HTMLElement>(null);
  const section4Ref = useRef<HTMLElement>(null);
  const section5Ref = useRef<HTMLElement>(null);
  const section6Ref = useRef<HTMLElement>(null);
  const section7Ref = useRef<HTMLElement>(null);
  const section8Ref = useRef<HTMLElement>(null);
  const section9Ref = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const section1InView = useInView(section1Ref, { once: true, margin: "-80px" });
  const section2InView = useInView(section2Ref, { once: true, margin: "-80px" });
  const section3InView = useInView(section3Ref, { once: true, margin: "-80px" });
  const section4InView = useInView(section4Ref, { once: true, margin: "-80px" });
  const section5InView = useInView(section5Ref, { once: true, margin: "-80px" });
  const section6InView = useInView(section6Ref, { once: true, margin: "-80px" });
  const section7InView = useInView(section7Ref, { once: true, margin: "-80px" });
  const section8InView = useInView(section8Ref, { once: true, margin: "-80px" });
  const section9InView = useInView(section9Ref, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  const banner = data?.bannerSection;
  const contentSection = data?.contentSection;

  const title = banner?.title || DEFAULT_H1;
  const subtitle = banner?.subtitle || DEFAULT_SUBTITLE;
  const intro = banner?.intro || DEFAULT_INTRO;
  const breadcrumbLabel =
    banner?.breadcrumbLabel || "Warranties & Guarantees";
  const bannerBackground = banner?.backgroundImage
    ? getSanityImageUrl(banner.backgroundImage)
    : "/about/banner-bg.webp";

  const quickQuestion =
    contentSection?.quickAnswerQuestion || DEFAULT_QUICK_QUESTION;
  const quickAnswer =
    contentSection?.quickAnswerAnswer || DEFAULT_QUICK_ANSWER;
  const quickAnswerLabel =
    contentSection?.quickAnswerLabel || DEFAULT_QUICK_ANSWER_LABEL;

  const trustStripItems: TrustStripItem[] =
    contentSection?.trustStripItems && contentSection.trustStripItems.length
      ? contentSection.trustStripItems
          .filter(
            (item): item is TrustStripItem =>
              !!item && typeof item.label === "string" && !!item.label,
          )
          .map((item) => ({
            icon:
              item.icon && typeof item.icon === "string" && item.icon.length
                ? item.icon
                : "document",
            label: item.label,
          }))
      : TRUST_STRIP_ITEMS;

  const hasSanitySections =
    contentSection?.sections && contentSection.sections.length > 0;
  const sections = hasSanitySections
    ? contentSection!.sections!.map((s) => {
        const contentText = s.content
          ? extractTextFromBlocks(s.content)
          : "";
        const contentParagraphs = contentText
          ? contentText.split(/(?<=[.!?])\s+/).filter((t) => t.trim())
          : [];
        const lastIdx = contentParagraphs.length - 1;
        const closing =
          contentParagraphs.length > 1 ? contentParagraphs[lastIdx] : "";
        const intro = contentParagraphs.length > 0 ? contentParagraphs[0] : "";
        const introRest =
          contentParagraphs.length > 2
            ? contentParagraphs.slice(1, lastIdx)
            : [];
        return {
          heading: s.heading || "",
          intro,
          introRest,
          items: s.items || [],
          closing,
        };
      })
    : DEFAULT_SECTIONS.map((s) => ({
        heading: s.heading,
        intro: (s as { intro?: string
  introRich?: import("sanity").PortableTextBlock[]; }).intro ?? "",
        introRest: (s as { introRest?: string[] }).introRest ?? [],
        items: s.items,
        closing: (s as { closing?: string }).closing ?? "",
      }));

  const section1Image = "/about/about1.webp";
  const section2Image = "/about/about2.webp";
  const section4Image = "/homepage/welcome/house1.webp";
  const section6Image = "/howwebuild/phase1/1.webp";
  const section8Image = "/homepage/welcome/house2.webp";
  const ctaImage = "/homepage/neighborhood/1.webp";

  const faqTitle = contentSection?.faqTitle || "FAQs";
  const baseFaqItems =
    contentSection?.faqItems?.length
      ? contentSection.faqItems.map((item, i) => ({
          id: i + 1,
          question: item.question || "",
          answer: item.answer || "",
        }))
      : DEFAULT_FAQ_ITEMS;

  const warrantyFaqItems: { id: number; question: string; answer: string
  answerRich?: import("sanity").PortableTextBlock[]; }[] =
    contentSection?.warrantyQuestions && contentSection.warrantyQuestions.length
      ? contentSection.warrantyQuestions.map((item, i) => ({
          id: baseFaqItems.length + i + 1,
          question: item.question || "",
          answer: item.answer || "",
        }))
      : SECTION_10_QA.map((item, i) => ({
          id: baseFaqItems.length + i + 1,
          question: item.q,
          answer: item.a,
      answerRich: getRichField(item, "a"),
        }));

  const faqItems = [...baseFaqItems, ...warrantyFaqItems];
  const legalWarrantyPoints =
    contentSection?.legalWarrantyPoints && contentSection.legalWarrantyPoints.length
      ? contentSection.legalWarrantyPoints
      : SECTION_6_LEGAL_ITEMS;
  const developerGuaranteePoints =
    contentSection?.developerGuaranteePoints && contentSection.developerGuaranteePoints.length
      ? contentSection.developerGuaranteePoints
      : SECTION_6_DEVELOPER_ITEMS;
  const ctaHeading = contentSection?.ctaHeading || DEFAULT_CTA.heading;
  const ctaText = contentSection?.ctaText || DEFAULT_CTA.text;
  const ctaButtons =
    contentSection?.ctaButtons?.length ?
      contentSection.ctaButtons
    : DEFAULT_CTA.buttons;

  return (
    <div className="overflow-x-clip">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[55vh] md:min-h-[60vh] w-full flex flex-col">
        <div className="absolute inset-0 z-0">
          <Image
            src={bannerBackground}
            alt=""
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-black/50" aria-hidden />
        <div className="relative z-10 flex min-h-[55vh] md:min-h-[60vh] flex-col">
          <div className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
            <h1 className="urw-bold text-3xl md:text-5xl lg:text-6xl text-white max-w-4xl leading-tight">
              {title}
            </h1>
            <p className="sentient-light mt-6 text-lg md:text-xl text-white/95 max-w-2xl leading-relaxed">
              {<RichContent value={getRichField(banner, "subtitle")} fallback={subtitle} />}
            </p>
            <p className="sentient-light mt-4 text-base md:text-lg text-white/90 max-w-2xl leading-relaxed">
              {<RichContent value={getRichField(banner, "intro")} fallback={intro} />}
            </p>
          </div>
          <div className="flex justify-center border-t border-white/30 pt-6 pb-8">
            <nav
              aria-label="Breadcrumb"
              className="sentient-light flex items-center gap-2 text-sm text-white/90"
            >
              <Link
                href="/"
                className="hover:text-white underline-offset-2 hover:underline"
              >
                Home
              </Link>
              <span className="text-white/50" aria-hidden>
                /
              </span>
              <span className="text-white">{breadcrumbLabel}</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Quick Answer */}
      <section className="bg-[#1a1a1a] py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="urw-bold mb-2 text-xs uppercase tracking-[0.25em] text-[#ffcb05]">
            {quickAnswerLabel}
          </p>
          <div className="mb-8 h-0.5 w-12 bg-[#ffcb05]" />
          <h2 className="urw-bold mb-6 text-2xl font-semibold text-white md:text-3xl lg:text-4xl">
            {quickQuestion}
          </h2>
          <div className="border-l-4 border-[#ffcb05] bg-white/5 pl-6 pr-4 py-5 md:pl-8 md:pr-6">
            <p className="sentient-light text-lg leading-relaxed text-white md:text-xl">
              {<RichContent value={getRichField(contentSection, "quickAnswerAnswer")} fallback={quickAnswer} />}
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-zinc-200 bg-zinc-50 py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {trustStripItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-zinc-800"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ffcb05]/20">
                <TrustIcon name={item.icon} />
              </div>
              <span className="urw-bold text-sm uppercase tracking-wider md:text-base">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 1: Why Warranties Matter – image left, content right */}
      <section
        ref={section1Ref}
        className="bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <motion.div
              className="relative order-2 h-[280px] overflow-hidden rounded-lg shadow-lg sm:h-[340px] lg:order-1 lg:h-[400px]"
              initial={{ opacity: 0, x: -40 }}
              animate={
                section1InView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }
              }
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Image
                src={section1Image}
                alt="Quality townhouse construction – PRA Developments"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div
              className="order-1 space-y-6 lg:order-2"
              initial={{ opacity: 0, x: 40 }}
              animate={
                section1InView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }
              }
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              <h2 className="urw-bold text-2xl font-semibold text-zinc-900 md:text-3xl">
                {sections[0]?.heading}
              </h2>
              {sections[0]?.intro ? (
                <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                  {<RichContent value={getRichField(sections[0], "intro")} fallback={sections[0].intro} />}
                </p>
              ) : null}
              {sections[0]?.introRest?.length
                ? sections[0].introRest.map((para, i) => (
                    <p
                      key={i}
                      className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl"
                    >
                      {para}
                    </p>
                  ))
                : null}
              {sections[0]?.items?.length ? (
                <ul
                  className="sentient-light list-disc space-y-2 pl-6 text-lg text-zinc-700 md:text-xl md:pl-8"
                  role="list"
                >
                  {sections[0].items.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {sections[0]?.closing ? (
                <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                  {sections[0].closing}
                </p>
              ) : null}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Statutory WA – content left, image right */}
      <section
        ref={section2Ref}
        className="bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -40 }}
              animate={
                section2InView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }
              }
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2 className="urw-bold text-2xl font-semibold text-zinc-900 md:text-3xl">
                {sections[1]?.heading}
              </h2>
              {sections[1]?.intro ? (
                <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                  {<RichContent value={getRichField(sections[1], "intro")} fallback={sections[1].intro} />}
                </p>
              ) : null}
              {sections[1]?.introRest?.length
                ? sections[1].introRest.map((para, i) => (
                    <p
                      key={i}
                      className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl"
                    >
                      {para}
                    </p>
                  ))
                : null}
              {sections[1]?.items?.length ? (
                <ul
                  className="sentient-light list-disc space-y-2 pl-6 text-lg text-zinc-700 md:text-xl md:pl-8"
                  role="list"
                >
                  {sections[1].items.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {sections[1]?.closing ? (
                <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                  {sections[1].closing}
                </p>
              ) : null}
            </motion.div>
            <motion.div
              className="relative h-[280px] overflow-hidden rounded-lg shadow-lg sm:h-[340px] lg:h-[400px]"
              initial={{ opacity: 0, x: 40 }}
              animate={
                section2InView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }
              }
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              <Image
                src={section2Image}
                alt="Western Australian building standards – PRA Developments"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: What Is Not Covered? – premium panel layout */}
      <section
        ref={section3Ref}
        className="bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-5xl">
          <motion.div
            className="overflow-hidden rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-sm sm:p-8 md:p-10"
            initial={{ opacity: 0, y: 24 }}
            animate={
              section3InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
            }
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <article className="space-y-6">
              <div className="max-w-3xl">
                <p className="urw-bold text-xs uppercase tracking-[0.25em] text-[#ffcb05]">
                  Warranty exclusions
                </p>
                <h2 className="urw-bold mt-2 text-2xl font-semibold text-zinc-900 md:text-3xl">
                  {sections[2]?.heading}
                </h2>
              </div>

              {sections[2]?.intro ? (
                <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                  {<RichContent value={getRichField(sections[2], "intro")} fallback={sections[2].intro} />}
                </p>
              ) : null}
              {sections[2]?.introRest?.length
                ? sections[2].introRest.map((para, i) => (
                    <p
                      key={i}
                      className="sentient-light text-base leading-relaxed text-zinc-700 md:text-lg"
                    >
                      {para}
                    </p>
                  ))
                : null}

              {sections[2]?.items?.length ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {sections[2].items.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-3 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4"
                    >
                      <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
                        {i + 1}
                      </div>
                      <p className="sentient-light text-sm leading-relaxed text-zinc-800 md:text-base">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              {sections[2]?.closing ? (
                <p className="sentient-light text-sm text-zinc-600 md:text-base">
                  {sections[2].closing}
                </p>
              ) : null}
            </article>
          </motion.div>
        </div>
      </section>

      {/* Section 4: Warranties for Ready-Made Townhouses – image left, content right */}
      <section
        ref={section4Ref}
        className="bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <motion.div
              className="relative order-2 h-[280px] overflow-hidden rounded-lg shadow-lg sm:h-[340px] lg:order-1 lg:h-[400px]"
              initial={{ opacity: 0, x: -40 }}
              animate={
                section4InView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }
              }
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Image
                src={section4Image}
                alt="Ready-made townhouse – PRA Developments"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div
              className="order-1 space-y-6 lg:order-2"
              initial={{ opacity: 0, x: 40 }}
              animate={
                section4InView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }
              }
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              <h2 className="urw-bold text-2xl font-semibold text-zinc-900 md:text-3xl">
                {sections[3]?.heading}
              </h2>
              {sections[3]?.intro ? (
                <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                  {<RichContent value={getRichField(sections[3], "intro")} fallback={sections[3].intro} />}
                </p>
              ) : null}
              {sections[3]?.introRest?.length
                ? sections[3].introRest.map((para, i) => (
                    <p
                      key={i}
                      className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl"
                    >
                      {para}
                    </p>
                  ))
                : null}
              {sections[3]?.items?.length ? (
                <ul
                  className="sentient-light list-disc space-y-2 pl-6 text-lg text-zinc-700 md:text-xl md:pl-8"
                  role="list"
                >
                  {sections[3].items.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {sections[3]?.closing ? (
                <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                  {sections[3].closing}
                </p>
              ) : null}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: Developer Guarantees vs Legal Warranties – two cards */}
      {sections[4] && (
        <section
          ref={section5Ref}
          className="bg-white py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={
                section5InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
              }
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-10"
            >
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="urw-bold text-2xl font-semibold text-zinc-900 md:text-3xl">
                  {sections[4].heading}
                </h2>
                {sections[4].intro ? (
                  <p className="sentient-light mt-4 text-lg leading-relaxed text-zinc-700 md:text-xl">
                    {<RichContent value={getRichField(sections[4], "intro")} fallback={sections[4].intro} />}
                  </p>
                ) : null}
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <motion.div
                  className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-6 md:p-8"
                  initial={{ opacity: 0, x: -20 }}
                  animate={
                    section5InView
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -20 }
                  }
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: 0.1,
                  }}
                >
                  <h3 className="urw-bold mb-4 text-xl font-semibold text-zinc-900 md:text-2xl">
                    Legal (Statutory) Warranties
                  </h3>
                  <ul
                    className="sentient-light list-disc space-y-2 pl-5 text-lg text-zinc-700 md:pl-6"
                    role="list"
                  >
                  {legalWarrantyPoints.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div
                  className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-6 md:p-8"
                  initial={{ opacity: 0, x: 20 }}
                  animate={
                    section5InView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }
                  }
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: 0.15,
                  }}
                >
                  <h3 className="urw-bold mb-4 text-xl font-semibold text-zinc-900 md:text-2xl">
                    Developer Guarantees
                  </h3>
                  <ul
                    className="sentient-light list-disc space-y-2 pl-5 text-lg text-zinc-700 md:pl-6"
                    role="list"
                  >
                  {developerGuaranteePoints.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Section 6: PRA Developments' Commitment to Quality – content left, image right */}
      {sections[5] && (
        <section
          ref={section6Ref}
          className="bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: -40 }}
                animate={
                  section6InView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }
                }
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <h2 className="urw-bold text-2xl font-semibold text-zinc-900 md:text-3xl">
                  {sections[5].heading}
                </h2>
                {sections[5].intro ? (
                  <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                    {<RichContent value={getRichField(sections[5], "intro")} fallback={sections[5].intro} />}
                  </p>
                ) : null}
                {sections[5].introRest?.length
                  ? sections[5].introRest.map((para, i) => (
                      <p
                        key={i}
                        className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl"
                      >
                        {para}
                      </p>
                    ))
                  : null}
                {sections[5].items?.length ? (
                  <ul
                    className="sentient-light list-disc space-y-2 pl-6 text-lg text-zinc-700 md:text-xl md:pl-8"
                    role="list"
                  >
                    {sections[5].items.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {sections[5].closing ? (
                  <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                    {sections[5].closing}
                  </p>
                ) : null}
              </motion.div>
              <motion.div
                className="relative h-[280px] overflow-hidden rounded-lg shadow-lg sm:h-[340px] lg:h-[400px]"
                initial={{ opacity: 0, x: 40 }}
                animate={
                  section6InView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 40 }
                }
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              >
                <Image
                  src={section6Image}
                  alt="PRA Developments quality construction – licensed builders and inspections"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
          </div>
        </div>
      </section>
      )}

      {/* Section 8: What Buyers Receive at Settlement – image left, content right */}
      {sections[6] && (
        <section
          ref={section7Ref}
          className="bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
              <motion.div
                className="relative order-2 h-[280px] overflow-hidden rounded-lg shadow-lg sm:h-[340px] lg:order-1 lg:h-[400px]"
                initial={{ opacity: 0, x: -40 }}
                animate={
                  section7InView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }
                }
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <Image
                  src={section8Image}
                  alt="Settlement and handover – warranty and compliance documentation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
              <motion.div
                className="order-1 space-y-6 lg:order-2"
                initial={{ opacity: 0, x: 40 }}
                animate={
                  section7InView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }
                }
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              >
                <h2 className="urw-bold text-2xl font-semibold text-zinc-900 md:text-3xl">
                  {sections[6].heading}
                </h2>
                {sections[6].intro ? (
                  <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                    {<RichContent value={getRichField(sections[6], "intro")} fallback={sections[6].intro} />}
                  </p>
                ) : null}
                {sections[6].introRest?.length
                  ? sections[6].introRest.map((para, i) => (
                      <p
                        key={i}
                        className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl"
                      >
                        {para}
                      </p>
                    ))
                  : null}
                {sections[6].items?.length ? (
                  <ul
                    className="sentient-light list-disc space-y-2 pl-6 text-lg text-zinc-700 md:text-xl md:pl-8"
                    role="list"
                  >
                    {sections[6].items.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {sections[6].closing ? (
                  <p className="sentient-light text-lg leading-relaxed text-zinc-700 md:text-xl">
                    {sections[6].closing}
                  </p>
                ) : null}
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Section 9: How to Make a Warranty Claim – vertical timeline */}
      {sections[7] && (
        <section
          ref={section8Ref}
          className="bg-zinc-50 py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-4xl">
            <motion.article
              className="space-y-8 rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-sm sm:p-8 md:p-10"
              initial={{ opacity: 0, y: 24 }}
              animate={
                section8InView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
              }
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="max-w-2xl">
                <h2 className="urw-bold text-2xl font-semibold text-zinc-900 md:text-3xl">
                  {sections[7].heading}
                </h2>
                {sections[7].intro ? (
                  <p className="sentient-light mt-3 text-lg leading-relaxed text-zinc-700 md:text-xl">
                    {<RichContent value={getRichField(sections[7], "intro")} fallback={sections[7].intro} />}
                  </p>
                ) : null}
              </div>

              {sections[7].items?.length ? (
                <ol
                  className="sentient-light relative mt-4 space-y-4 pl-4"
                  role="list"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-2 left-4 w-px bg-zinc-200"
                  />
                  {sections[7].items.map((item, i) => (
                    <li
                      key={i}
                      className="relative flex gap-4 rounded-2xl bg-white/80 p-4 pl-6 md:p-5 md:pl-7"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffcb05]/90 text-sm font-semibold text-zinc-900">
                        {i + 1}
                      </div>
                      <p className="leading-relaxed text-zinc-800 md:text-lg">
                        {item}
                      </p>
                    </li>
                  ))}
                </ol>
              ) : null}

              {sections[7].closing ? (
                <p className="sentient-light text-sm text-zinc-600">
                  {sections[7].closing}
                </p>
              ) : null}
            </motion.article>
          </div>
        </section>
      )}

      {/* FAQs – existing FAQ component */}
      <FAQ customTitle={faqTitle} customQuestions={faqItems} />

      {/* Final Call to Action */}
      <section
        ref={ctaRef}
        className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={ctaImage}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-zinc-900/75 z-[1]" aria-hidden />
        </div>
        <motion.div
          className="relative z-10 mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="urw-bold text-3xl font-semibold text-white md:text-4xl">
            {ctaHeading}
          </h2>
          <p className="sentient-light mt-4 text-lg text-white/90 md:text-xl">
            {ctaText}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {ctaButtons.map((btn, i) => (
              <Link
                key={i}
                href={btn.url || "#"}
                className="inline-flex items-center gap-2 rounded-full bg-[#ffcb05] px-6 py-3 urw-bold text-sm uppercase tracking-wider text-zinc-900 transition hover:bg-[#f5c004]"
              >
                {btn.label}
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
