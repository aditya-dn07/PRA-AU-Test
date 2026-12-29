import AboutSalesProcess from "@/components/about/AboutSalesProcess";
import BuyingSections from "@/components/homepage/BuyingSections";
import RichContent from "@/components/RichContent";
import { getAboutPageData } from "@/lib/about-page";
import { getHeroSection } from "@/lib/hero-section";
import { getRichField } from "@/lib/rich-text";

export default async function BuyingGuide() {
  const [hero, about] = await Promise.all([
    getHeroSection(),
    getAboutPageData(),
  ]);
  const badges = hero?.supportBadges?.length ? hero.supportBadges
    : ["Australian‑Standard Warranty", "Transparent Fixed Pricing", "Proven Track Record"];

  return (
    <div id="buying-guide" className="scroll-mt-24">
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-8">
        <h2 className="mb-5 text-3xl urw-bold md:text-5xl">Buying with PRA Developments</h2>
        <RichContent value={getRichField(hero, "subheadline")} fallback={hero?.subheadline && <p>{hero.subheadline}</p>} />
        <RichContent value={getRichField(hero, "subtitle")} fallback={hero?.subtitle && <p>{hero.subtitle}</p>} />
        <ul className="mt-4 flex flex-wrap gap-3">
          {badges.map((label) => <li key={label} className="rounded-full border border-zinc-300 px-4 py-2">{label}</li>)}
        </ul>
      </section>
      <BuyingSections />
      <AboutSalesProcess salesProcess={about?.salesProcessSection} />
    </div>
  );
}
