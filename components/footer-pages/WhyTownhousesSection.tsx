import Link from "next/link";

interface Stat {
  value: string;
  label: string;
}

interface LandmarkSectionProps {
  smallHeading: string;
  heading: string;
  bodyText: string;
  /** Optional closing paragraph below bodyText. */
  closingText?: string;
  /** Use stats when provided (value + label per column). */
  stats?: Stat[];
  /** When stats is not provided, benefits (strings) are shown as 1, 2, 3… with label = benefit. */
  benefits?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
}

const LandmarkSection = ({
  smallHeading,
  heading,
  bodyText,
  closingText,
  stats: statsProp,
  benefits = [],
  ctaLabel = "Explore Residences",
  ctaUrl = "#",
}: LandmarkSectionProps) => {
  // Support both stats (value+label) and benefits (string[]) from parent/Sanity
  const stats: Stat[] =
    statsProp && statsProp.length > 0
      ? statsProp
      : benefits.map((label, i) => ({ value: String(i + 1), label }));
  return (
    <section className="bg-[#F9F7F5] py-12 md:py-16 px-6 lg:px-16 border-b border-zinc-200 overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full min-w-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-5 flex flex-col pr-12 pb-8 lg:pb-0">
            <div className="inline-block w-fit mb-4">
              <h2 className="text-[10px] uppercase tracking-[0.3em] text-zinc-900 font-bold">
                {smallHeading}
              </h2>
              <div className="h-[2px] bg-[#B4C3C7] mt-1 w-full" />
            </div>
            
            <h3 className="text-4xl md:text-5xl font-medium text-black leading-[1.1] mb-6 tracking-tight urw-bold">
              {heading}
            </h3>
            
            <p className="text-lg text-zinc-600 leading-relaxed mb-4 max-w-sm sentient-light">
              {bodyText}
            </p>
            {closingText ? (
              <p className="text-lg text-zinc-600 leading-relaxed mb-6 max-w-sm sentient-light">
                {closingText}
              </p>
            ) : (
              <div className="mb-6" />
            )}

            <Link
              href={ctaUrl}
              className="text-[11px] uppercase tracking-[0.2em] text-zinc-900 font-bold underline underline-offset-[6px] hover:text-zinc-600 transition-colors inline-flex items-center gap-3"
            >
              {ctaLabel}
              <span className="text-lg" aria-hidden>→</span>
            </Link>
          </div>

          {/* Right Side: Stats with vertical dividers */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`
                  flex flex-col gap-3 md:gap-4 px-6 md:px-8 py-5 md:py-6
                  border-l border-zinc-300 first:border-l-zinc-300
                  ${index === 0 ? "lg:border-l" : "border-l"}
                `}
              >
                {/* Number */}
                <span className="text-5xl md:text-6xl font-light text-zinc-400 tracking-tighter leading-none">
                  {stat.value}
                </span>

                {/* Description - Tight to number */}
                <p className="text-sm md:text-base text-zinc-500 leading-snug max-w-[160px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default LandmarkSection;