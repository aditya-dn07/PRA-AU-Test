import Image from "next/image";
import Link from "next/link";

export interface BannerProps {
  title?: string;
  compact?: boolean;
  heading: string;
  backgroundImage?: string;
  /** Optional trust signals shown with checkmarks. */
  trustSignals?: string[];
  /** The current page label. Omit it to hide the breadcrumb. */
  breadcrumbLabel?: string;
}

const Banner = ({
  title,
  compact = false,
  heading,
  backgroundImage,
  trustSignals,
  breadcrumbLabel,
}: BannerProps) => {
  const showBreadcrumb = Boolean(breadcrumbLabel?.trim());

  return (
    <section className="relative flex w-full flex-col">
      {/* Background Image – absolute layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage || "/footer/banner-bg.webp"}
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
      </div>

      {/* Dark overlay for text readability */}
      <div
        className="absolute inset-0 z-[1] bg-black/50"
        aria-hidden
      />

      {/* Content */}
      <div className={`relative z-10 grid place-items-center ${compact ? "min-h-[30vh] md:min-h-[50vh]" : "min-h-screen"}`}>
        <div className={`relative flex w-full flex-col items-center px-4 text-center ${compact ? "py-20" : "py-24"}`}>
          {title ? (
            <p className="mb-6 max-w-2xl whitespace-pre-line sentient-light text-xl text-white md:mb-8 md:text-3xl">
              {title}
            </p>
          ) : null}
          <h1 className={`max-w-5xl text-balance whitespace-pre-line text-4xl leading-none urw-bold ${compact
            ? "text-white md:text-6xl lg:text-7xl"
            : "text-[#ffcb05] md:text-5xl lg:text-6xl"}`}>
            {heading}
          </h1>
          {trustSignals && trustSignals.length > 0 ? (
            <ul
              className="mt-6 flex list-none flex-wrap items-center justify-center gap-3 md:gap-4 lg:absolute lg:top-full lg:-mt-16"
              role="list"
              aria-label="Support badges"
            >
              {trustSignals.map((label, i) => (
                <li key={i}>
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm md:text-base border border-white/25 bg-black/40"
                    style={{
                      WebkitBackdropFilter: "blur(4px)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    <span className="text-white/90 shrink-0" aria-hidden>
                      ✓
                    </span>
                    <span className="font-medium">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Breadcrumb at bottom center */}
        {showBreadcrumb ? (
          <div className="absolute inset-x-0 bottom-0 border-t border-white/30 px-4 pb-8 pt-6 text-center">
            <nav aria-label="Breadcrumb" className="sentient-light text-sm text-white/90">
              <Link href="/" className="hover:text-white underline-offset-2 hover:underline">
                Home
              </Link>
              <span className="mx-2" aria-hidden>
                /
              </span>
              <span className="text-white" aria-current="page">{breadcrumbLabel?.trim()}</span>
            </nav>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default Banner;
