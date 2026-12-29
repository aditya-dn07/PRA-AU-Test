import AboutSalesProcess from "@/components/about/AboutSalesProcess";
import BuyerPathways from "@/components/homepage/BuyerPathways";
import HowWeWork from "@/components/homepage/HowWeWork";
import OffPlanConfidence from "@/components/homepage/OffPlanConfidence";
import OurBuildingPhilosophy from "@/components/homepage/OurBuildingPhilosophy";
import StandardInclusions from "@/components/homepage/StandardInclusions";
import WhatWeDo from "@/components/homepage/WhatWeDo";
import RichContent from "@/components/RichContent";
import { getAboutPageData } from "@/lib/about-page";
import { getBuildingPhilosophySection } from "@/lib/building-philosophy-section";
import { getHomeBuyerPathwaysSection } from "@/lib/buyer-pathways-section";
import { getHeroSection } from "@/lib/hero-section";
import { getHomeHowWeWorkSection } from "@/lib/home-how-we-work-section";
import { getOffPlanConfidenceSection } from "@/lib/off-plan-confidence-section";
import { getRichField } from "@/lib/rich-text";
import { getStandardInclusionsSection } from "@/lib/standard-inclusions-section";
import { getWhatWeDoSection } from "@/lib/what-we-do-section";

export default async function BuyingGuide() {
  const [hero, about, services, philosophy, pathways, inclusions, offPlan, steps] = await Promise.all([
    getHeroSection(), getAboutPageData(), getWhatWeDoSection(), getBuildingPhilosophySection(),
    getHomeBuyerPathwaysSection(), getStandardInclusionsSection(), getOffPlanConfidenceSection(), getHomeHowWeWorkSection(),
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
      <WhatWeDo initialData={services} />
      <OurBuildingPhilosophy initialData={philosophy} />
      <BuyerPathways initialData={pathways} />
      <StandardInclusions initialData={inclusions} />
      <OffPlanConfidence initialData={offPlan} />
      <HowWeWork initialData={steps} />
      <AboutSalesProcess salesProcess={about?.salesProcessSection} />
    </div>
  );
}
