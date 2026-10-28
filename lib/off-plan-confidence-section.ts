import { getRichField } from "@/lib/rich-text";
import { client } from "@/sanity/lib/client";
import { getSanityImageUrl } from "@/lib/sanity-image";

export interface OffPlanConfidenceSectionData {
  sectionLabel: string;
  heading: string;
  copy: string;
  copyRich?: import("sanity").PortableTextBlock[];
  buttonText: string;
  buttonLink: string;
  secondaryLinkText: string;
  secondaryLinkUrl: string;
  image?: {
    asset?: { _id?: string; _ref?: string; url?: string };
  };
}

const OFF_PLAN_CONFIDENCE_QUERY = `*[_type == "homeOffPlanConfidenceSection" && _id == "homeOffPlanConfidenceSection"][0]{
  sectionLabel,
  heading,
  copy,
  buttonText,
  buttonLink,
  secondaryLinkText,
  secondaryLinkUrl,
  image{
    asset->{
      _id,
      _ref,
      url
    }
  }
}`;

export async function getOffPlanConfidenceSection(): Promise<OffPlanConfidenceSectionData | null> {
  try {
    const data = await client.fetch<any>(OFF_PLAN_CONFIDENCE_QUERY);
    if (!data) return null;
    return {
      sectionLabel:
        data.sectionLabel ?? "Off-the-plan confidence",
      heading:
        data.heading ??
        "Buying off the plan should feel structured, not risky",
      copy: data.copy ?? "",
      copyRich: getRichField(data, "copy"),
      buttonText:
        data.buttonText ?? "Learn about buying off the plan",
      buttonLink: data.buttonLink ?? "/how-we-build#off-the-plan",
      secondaryLinkText: data.secondaryLinkText ?? "How we build",
      secondaryLinkUrl: data.secondaryLinkUrl ?? "/how-we-build",
      image: data.image,
    };
  } catch (error) {
    console.error("Error fetching off-plan confidence section:", error);
    return null;
  }
}

export const fallbackOffPlanConfidenceData: Omit<
  OffPlanConfidenceSectionData,
  "image"
> = {
  sectionLabel: "Off-the-plan confidence",
  heading: "Buying off the plan should feel structured, not risky",
  copy: "Some buyers prefer not to purchase off the plan. That is completely understandable. If you are considering off-the-plan opportunities, we keep the process clear with written documentation, realistic timelines, and structured milestones. If you want maximum certainty, we will guide you towards homes that are already built or already under construction.",
  buttonText: "Learn about buying off the plan",
  buttonLink: "/how-we-build#off-the-plan",
  secondaryLinkText: "How we build",
  secondaryLinkUrl: "/how-we-build",
};
