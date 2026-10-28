"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Link from "next/link";
import type {
  InvestorsWhoInvestmentForSection,
  InvestorsWhoInvestmentForItem,
} from "@/lib/investors-page";
import RichTextRenderer from "@/components/RichTextRenderer";

// Simple inline icons for each card (people, portfolio, home, handshake, partner)
const CARD_ICONS: React.ReactNode[] = [
  <svg key="people" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-zinc-700">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
  </svg>,
  <svg key="portfolio" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-zinc-700">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
  </svg>,
  <svg key="home" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-zinc-700">
    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
  </svg>,
  <svg key="handshake" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-zinc-700">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
  </svg>,
  <svg key="partner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-zinc-700">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
  </svg>,
];

const DEFAULT_ITEMS: InvestorsWhoInvestmentForItem[] = [
  { title: "First-time property investors" },
  { title: "Investors building long-term portfolios" },
  { title: "Buyers seeking new-build investment properties" },
  { title: "Landowners exploring development partnerships" },
  {
    title: "Investors looking for a structured, hands-on development partner",
  },
];

const DEFAULT_SECTION: InvestorsWhoInvestmentForSection = {
  ctaHeading: "Ready to Explore Opportunities?",
  ctaButtonText: "Check out our latest properties",
  ctaButtonLink: "/properties",
  sectionHeading: "Who This Investment Is For",
  sectionIntro: "Our investment opportunities are well suited to:",
  items: DEFAULT_ITEMS,
  closingText: "No prior development experience is required.",
};

interface WhoInvestmentForSectionProps {
  data: InvestorsWhoInvestmentForSection | null | undefined;
}

export default function WhoInvestmentForSection({
  data,
}: WhoInvestmentForSectionProps) {
  const section = data ?? DEFAULT_SECTION;
  const items = section.items?.length ? section.items : DEFAULT_ITEMS;

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-[#f6f1ea]">
      <div className="max-w-7xl mx-auto">
        {/* CTA block */}
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 urw-bold mb-6">
            {section.ctaHeading}
          </h2>
          <Link
            href={section.ctaButtonLink || "/properties"}
            className="inline-flex items-center gap-2 bg-[#ffcb05] text-black hover:bg-[#e6b800] font-semibold py-3.5 px-6 rounded-full transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase"
          >
            <span>👉</span>
            {section.ctaButtonText || "Check out our latest properties"}
          </Link>
        </div>

        {/* Who This Investment Is For – heading + intro */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 text-center mb-4 urw-bold">
          {section.sectionHeading}
        </h2>
        {<RichContent value={getRichField(section, "sectionIntro")} fallback={section.sectionIntro && (
          <p className="text-zinc-600 sentient-light text-center text-lg mb-12 max-w-2xl mx-auto">
            {section.sectionIntro}
          </p>
        )} />}

        {/* Cards grid – 2 cols md, 3 cols lg (3+2 for 5 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  {CARD_ICONS[index % CARD_ICONS.length]}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-zinc-800 mb-3 urw-bold">
                {item.title}
              </h3>
              {item.description && (
                <RichTextRenderer
                  content={item.description}
                  paragraphClassName="text-zinc-600 sentient-light leading-relaxed text-base"
                />
              )}
            </div>
          ))}
        </div>

        {/* Closing text */}
        {<RichContent value={getRichField(section, "closingText")} fallback={section.closingText && (
          <p className="text-zinc-600 sentient-light text-center text-base md:text-lg max-w-2xl mx-auto">
            {section.closingText}
          </p>
        )} />}
      </div>
    </section>
  );
}
