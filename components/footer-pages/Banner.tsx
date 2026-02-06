import Image from "next/image";
import Link from "next/link";

export interface BannerProps {
  title?: string;
  heading: string;
  backgroundImage?: string;
  /** Optional trust signals shown with checkmarks. */
  trustSignals?: string[];
  /** Shown as "Home • {breadcrumbLabel}" at bottom. If empty, breadcrumb is hidden. */
  breadcrumbLabel?: string;
}

const Banner = ({
  title,
  heading,
  backgroundImage,
  trustSignals,
  breadcrumbLabel,
}: BannerProps) => {
  const showBreadcrumb = Boolean(breadcrumbLabel?.trim());
  const breadcrumbText = breadcrumbLabel?.trim()
    ? `Home • ${breadcrumbLabel.trim()}`
    : "";

  return (
    <div className="relative min-h-screen w-full flex flex-col">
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
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Main hero content – centered in upper portion */}
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          {title ? (
            <p className="sentient-light text-lg md:text-xl text-white/90 max-w-2xl mb-4 md:mb-6 whitespace-pre-line">
              {title}
            </p>
          ) : null}
          <h1 className="urw-bold text-3xl md:text-5xl lg:text-6xl text-white max-w-5xl leading-tight whitespace-pre-line">
            {heading}
          </h1>
          {trustSignals && trustSignals.length > 0 ? (
            <ul
              className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4 list-none"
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
          <div className="flex justify-center pb-8 md:pb-10">
            <nav aria-label="Breadcrumb" className="sentient-light text-sm md:text-base text-white/90">
              <Link href="/" className="hover:text-white underline-offset-2 hover:underline">
                Home
              </Link>
              <span className="mx-2" aria-hidden>
                •
              </span>
              <span className="text-white">{breadcrumbLabel?.trim()}</span>
            </nav>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Banner;
