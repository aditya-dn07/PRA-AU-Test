"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

interface HomeownersInvestorsSectionProps {
  /** Left tile */
  leftHeading?: string;
  leftSubheading?: string;
  leftBody?: string;
  leftBodyRich?: import("sanity").PortableTextBlock[];
  /** Right tile */
  rightHeading?: string;
  rightSubheading?: string;
  rightBody?: string;
  rightBodyRich?: import("sanity").PortableTextBlock[];
}

const defaultLeft = {
  heading: "Townhouses for Homeowners and Investors",
  subheading: "Suitable for living or investing",
  body:
    "Our townhouse developments in Perth are suitable for a range of buyers. Owner-occupiers value the practical layouts, modern finishes and completed presentation. Investors benefit from properties designed for rental demand and low ongoing maintenance.\n\nWe consider location, local demand and long-term usability when planning each development. This helps ensure the townhouses remain attractive to future buyers and tenants alike.",
};

const defaultRight = {
  heading: "Why PRA Developments",
  subheading: "Quality townhouses across Perth",
  body:
    "PRA Developments is a Perth-based townhouse developer focused on Belmont and surrounding suburbs. We deliver fixed-price, ready-made homes with premium inclusions and Australian-standard warranties.\n\nOur website showcases current projects, floor plans and pricing. Browse our townhouse developments, book a visit or get in touch to discuss your next home or investment.",
};

export default function HomeownersInvestorsSection({
  leftHeading = defaultLeft.heading,
  leftSubheading = defaultLeft.subheading,
  leftBody = defaultLeft.body, leftBodyRich,
  rightHeading = defaultRight.heading,
  rightSubheading = defaultRight.subheading,
  rightBody = defaultRight.body, rightBodyRich,
}: HomeownersInvestorsSectionProps) {
  return (
    <section className="bg-white py-16 md:py-20 px-6 lg:px-16 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left tile */}
          <div className="lg:pr-12 pb-12 lg:pb-0">
            {leftHeading && (
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-3">
                {leftHeading}
              </h2>
            )}
            {leftSubheading && (
              <h3 className="text-lg font-semibold text-zinc-700 mb-6">
                {leftSubheading}
              </h3>
            )}
            {<RichContent value={leftBodyRich} fallback={leftBody && (
              <div className="text-zinc-600 text-base leading-relaxed space-y-4">
                {leftBody.split(/\n\n+/).map((para, i) => (
                  <p key={i}>{para.trim()}</p>
                ))}
              </div>
            )} />}
          </div>

          {/* Right tile – left border is the middle line */}
          <div className="lg:border-l border-zinc-200 lg:pl-12 pt-12 lg:pt-0">
            {rightHeading && (
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-3">
                {rightHeading}
              </h2>
            )}
            {rightSubheading && (
              <h3 className="text-lg font-semibold text-zinc-700 mb-6">
                {rightSubheading}
              </h3>
            )}
            {<RichContent value={rightBodyRich} fallback={rightBody && (
              <div className="text-zinc-600 text-base leading-relaxed space-y-4">
                {rightBody.split(/\n\n+/).map((para, i) => (
                  <p key={i}>{para.trim()}</p>
                ))}
              </div>
            )} />}
          </div>
        </div>
      </div>
    </section>
  );
}
