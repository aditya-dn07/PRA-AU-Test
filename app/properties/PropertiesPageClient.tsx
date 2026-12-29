import Link from "next/link";
import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import PropertyGrid from "@/components/properties/PropertyGrid";
import RichContent from "@/components/RichContent";
import { getRichField } from "@/lib/rich-text";
import BuyingGuide from "@/components/properties/BuyingGuide";
import PropertiesIntro from "@/components/properties/PropertiesIntro";
import PropertiesBelmontFocus from "@/components/properties/PropertiesBelmontFocus";
import PropertiesTypesExplainer from "@/components/properties/PropertiesTypesExplainer";
import PropertiesOffPlanTurnkey from "@/components/properties/PropertiesOffPlanTurnkey";
import PropertiesBuyerPathways from "@/components/properties/PropertiesBuyerPathways";
import PropertiesFAQs from "@/components/properties/PropertiesFAQs";
import PropertiesFinalCTA from "@/components/properties/PropertiesFinalCTA";
import { filterAustralianProperties, type PropertyCriteria } from "@/lib/property-filters";
import type { HomeProperty } from "@/lib/properties";
import type { PropertiesBannerSection } from "@/lib/properties-page";
import { getSanityImageUrl, PERTH_LISTINGS_IMAGE } from "@/lib/sanity-image";
import { getPropertiesHeroSection } from "@/lib/properties-hero-section";

export default async function PropertiesPageClient({ bannerSection, inventory, criteria }: {
  bannerSection: PropertiesBannerSection | null;
  inventory: HomeProperty[] | null;
  criteria: PropertyCriteria;
}) {
  const hero = await getPropertiesHeroSection();
  const heroTitle = hero?.title?.trim() || "Properties for Sale in Perth";
  const highlight = hero?.highlightedText?.trim() || "in Perth";
  const heading = heroTitle.toLowerCase().includes(highlight.toLowerCase()) ? heroTitle : `${heroTitle} ${highlight}`;
  const backgroundImage = hero?.backgroundImageApprovedForAustralia ? getSanityImageUrl(hero.backgroundImage) : "";
  const matching = filterAustralianProperties(inventory ?? [], criteria);
  const available = matching.filter((property) => property.status !== "sold-out");
  const sold = matching.filter((property) => property.status === "sold-out");
  const isFiltered = Object.values(criteria).some(Boolean);

  return (
    <>
      <Navbar />
      <Banner
        compact
        heading={heading}
        backgroundImage={backgroundImage || PERTH_LISTINGS_IMAGE}
        breadcrumbLabel="Properties"
      />
      <section id="properties-grid" className="scroll-mt-24 px-4 py-12 min-[360px]:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-3xl urw-bold md:text-5xl">Available &amp; Upcoming Properties</h2>
          {isFiltered && <Link className="mb-5 inline-block underline" href="/properties">Clear property filters</Link>}
          {inventory === null ? (
            <p>Listings are temporarily unavailable. <Link className="underline" href="/contact-us">Contact the team</Link> for current availability.</p>
          ) : available.length ? (
            <PropertyGrid properties={available} action={bannerSection?.viewPropertyButtonText} />
          ) : (
            <p>No available properties match this search. <Link className="underline" href="/contact-us">Enquire about upcoming homes</Link>.</p>
          )}
        </div>
      </section>
      <section id="portfolio" className="bg-zinc-50 px-4 py-12 min-[360px]:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-3xl urw-bold md:text-5xl">Sold Properties</h2>
          {inventory === null ? <p>Sold listings are temporarily unavailable.</p> : sold.length ? (
            <PropertyGrid properties={sold} action={bannerSection?.viewPropertyButtonText} />
          ) : <p>No sold properties match this search.</p>}
        </div>
      </section>
      <PropertiesIntro />
      <PropertiesBelmontFocus />
      <PropertiesTypesExplainer />
      <PropertiesOffPlanTurnkey />
      <PropertiesBuyerPathways />
      {(hero?.subheading || getRichField(hero, "subheading") || hero?.supportingLine) && (
        <section aria-label="Buying information" className="mx-auto max-w-7xl px-4 pt-8 sm:px-8">
          <RichContent value={getRichField(hero, "subheading")} fallback={hero?.subheading && <p>{hero.subheading}</p>} />
          {hero?.supportingLine && <p>{hero.supportingLine}</p>}
        </section>
      )}
      <BuyingGuide />
      <PropertiesFAQs />
      <PropertiesFinalCTA />
    </>
  );
}
