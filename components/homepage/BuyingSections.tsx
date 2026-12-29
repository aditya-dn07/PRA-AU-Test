import { getBuildingPhilosophySection } from "@/lib/building-philosophy-section";
import { getHomeBuyerPathwaysSection } from "@/lib/buyer-pathways-section";
import { getHomeHowWeWorkSection } from "@/lib/home-how-we-work-section";
import { getOffPlanConfidenceSection } from "@/lib/off-plan-confidence-section";
import { getStandardInclusionsSection } from "@/lib/standard-inclusions-section";
import { getWhatWeDoSection } from "@/lib/what-we-do-section";
import BuyerPathways from "./BuyerPathways";
import HowWeWork from "./HowWeWork";
import OffPlanConfidence from "./OffPlanConfidence";
import OurBuildingPhilosophy from "./OurBuildingPhilosophy";
import StandardInclusions from "./StandardInclusions";
import WhatWeDo from "./WhatWeDo";

export default async function BuyingSections() {
  const [services, philosophy, pathways, inclusions, offPlan, steps] =
    await Promise.all([
      getWhatWeDoSection(),
      getBuildingPhilosophySection(),
      getHomeBuyerPathwaysSection(),
      getStandardInclusionsSection(),
      getOffPlanConfidenceSection(),
      getHomeHowWeWorkSection(),
    ]);

  return (
    <>
      <WhatWeDo initialData={services} />
      <OurBuildingPhilosophy initialData={philosophy} />
      <BuyerPathways initialData={pathways} />
      <StandardInclusions initialData={inclusions} />
      <OffPlanConfidence initialData={offPlan} />
      <HowWeWork initialData={steps} />
    </>
  );
}
