import { client } from "@/sanity/lib/client";
import type { PortableTextBlock } from "sanity";

export interface HowWeWorkStep {
  title: string;
  description: string | PortableTextBlock[];
}

export interface HomeHowWeWorkSectionData {
  sectionLabel: string;
  heading: string;
  steps: HowWeWorkStep[];
}

const HOME_HOW_WE_WORK_QUERY = `*[_type == "homeHowWeWorkSection" && _id == "homeHowWeWorkSection"][0]{
  sectionLabel,
  heading,
  steps[]{
    title,
    description
  }
}`;

export async function getHomeHowWeWorkSection(): Promise<HomeHowWeWorkSectionData | null> {
  try {
    const data = await client.fetch<any>(HOME_HOW_WE_WORK_QUERY);
    if (!data) return null;
    return {
      sectionLabel:
        data.sectionLabel ?? "HOW WE WORK",
      heading: data.heading ?? "Simple 3‑Step Buying Process",
      steps: Array.isArray(data.steps) ? data.steps : [],
    };
  } catch (error) {
    console.error("Error fetching home how we work section:", error);
    return null;
  }
}

export const fallbackHowWeWorkData: HomeHowWeWorkSectionData = {
  sectionLabel: "HOW WE WORK",
  heading: "Simple 3‑Step Buying Process",
  steps: [
    {
      title: "Step 1 — Contact Us",
      description:
        "Our team shares the available homes, pricing and timeline.",
    },
    {
      title: "Step 2 — Review & Sign Sales Agreement",
      description: "Clear conditions, no hidden clauses.",
    },
    {
      title: "Step 3 — Settlement & Move‑In",
      description:
        "We deliver your new home exactly as promised.",
    },
  ],
};
