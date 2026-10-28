import { client } from "@/sanity/lib/client";
import type { PortableTextBlock } from "sanity";

export interface HowWeBuildBannerSection {
  title?: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  breadcrumbLabel?: string;
}

export interface HowWeBuildPhaseImage {
  asset?: {
    _id?: string;
    _ref?: string;
    url?: string;
  };
}

export interface HowWeBuildPhase {
  phaseNumber?: number;
  title?: string;
  shortTitle?: string;
  description?: string | PortableTextBlock[];
  images?: HowWeBuildPhaseImage[];
}

export interface HowWeBuildPhasesSection {
  phases?: HowWeBuildPhase[];
}

export interface HowWeBuildBuildingProcessSection {
  heading?: string;
}

export interface HowWeBuildCTASection {
  heading?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  email?: string;
  phone?: string;
}

export interface HowWeBuildPageData {
  bannerSection?: HowWeBuildBannerSection | null;
  buildingProcessSection?: HowWeBuildBuildingProcessSection | null;
  phasesSection?: HowWeBuildPhasesSection | null;
  ctaSection?: HowWeBuildCTASection | null;
}

const HOW_WE_BUILD_PAGE_QUERY = `{
  "bannerSection": *[_type == "howWeBuildBannerSection" && _id == "howWeBuildBannerSection"][0]{
    title,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel
  },
  "buildingProcessSection": *[_type == "howWeBuildBuildingProcessSection" && _id == "howWeBuildBuildingProcessSection"][0]{
    heading
  },
  "phasesSection": *[_type == "howWeBuildPhasesSection" && _id == "howWeBuildPhasesSection"][0]{
    phases[]{
      phaseNumber,
      title,
      shortTitle,
      description,
      images[]{
        asset->{
          _id,
          _ref,
          url
        }
      }
    }
  },
  "ctaSection": *[_type == "howWeBuildCTASection" && _id == "howWeBuildCTASection"][0]{
    heading,
    subtitle,
    email,
    phone
  }
}`;

export async function getHowWeBuildPageData(): Promise<HowWeBuildPageData | null> {
  try {
    const data = await client.fetch<HowWeBuildPageData>(HOW_WE_BUILD_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching How We Build page data:", error);
    return null;
  }
}

