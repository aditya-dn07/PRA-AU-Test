import Link from "next/link";
import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import PropertyGrid from "@/components/properties/PropertyGrid";
import type { PortfolioBannerSection } from "@/lib/portfolio-page";
import type { HomeProperty } from "@/lib/properties";
import { filterAustralianProperties } from "@/lib/property-filters";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function PortfolioPageClient({ bannerSection, inventory }: {
  bannerSection: PortfolioBannerSection | null;
  inventory: HomeProperty[] | null;
}) {
  const sold = filterAustralianProperties(inventory ?? [], { status: "sold-out" });
  return (
    <>
      <Navbar />
      <Banner
        compact
        heading={bannerSection?.title || "Portfolio"}
        backgroundImage={getSanityImageUrl(bannerSection?.backgroundImage) || "/portfolio/banner-bg.webp"}
        breadcrumbLabel={bannerSection?.breadcrumbLabel || "Portfolio"}
      />
      <section className="px-4 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-3xl urw-bold md:text-5xl">Sold Developments</h2>
          {sold.length > 0 && <PropertyGrid properties={sold} />}
          {sold.length === 0 && (
            <p>{inventory === null ? "Sold listings are temporarily unavailable." : "No sold projects are currently listed."}{" "}
              <Link href="/properties" className="underline">View available properties</Link>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
