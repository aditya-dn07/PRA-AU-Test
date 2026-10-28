import { getRichField } from "@/lib/rich-text";
import { client } from "@/sanity/lib/client";

export interface BuildingPhilosophyFeature {
  icon?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  title: string;
  description?: string;
}

export interface BuildingPhilosophySectionData {
  sectionTitle: string;
  heading: string;
  bodyText: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  features: Array<{
    icon?: string;
    title: string;
    description?: string;
  }>;
  linkText: string;
  linkUrl: string;
}

const BUILDING_PHILOSOPHY_QUERY = `*[_type == "buildingPhilosophySection" && _id == "buildingPhilosophySection"][0]{
  sectionTitle,
  heading,
  bodyText,
  features[]{
    icon{
      asset->{
        _id,
        _ref,
        url
      }
    },
    title,
    description
  },
  linkText,
  linkUrl
}`;

export async function getBuildingPhilosophySection(): Promise<
  BuildingPhilosophySectionData | null
> {
  try {
    const data = await client.fetch<any>(BUILDING_PHILOSOPHY_QUERY);
    if (!data) return null;

    // Transform the data to match the interface
    const transformedData: BuildingPhilosophySectionData = {
      sectionTitle: data.sectionTitle,
      heading: data.heading,
      bodyText: data.bodyText,
      bodyTextRich: getRichField(data, "bodyText"),
      features:
        data.features?.map((feature: BuildingPhilosophyFeature) => ({
          icon: feature.icon?.asset?.url || "",
          title: feature.title,
          description: feature.description,
        })) || [],
      linkText: data.linkText,
      linkUrl: data.linkUrl,
    };

    return transformedData;
  } catch (error) {
    console.error("Error fetching building philosophy section:", error);
    return null;
  }
}

// Fallback data
export const fallbackBuildingPhilosophyData: BuildingPhilosophySectionData = {
  sectionTitle: "OUR BUILDING PHILOSOPHY",
  heading: "Designed for Real Living",
  bodyText:
    "We don't just build houses — we design homes that fit everyday life. Every layout, fixture and detail is thoughtfully planned for comfort, durability and practicality.",
  features: [
    {
      icon: "/heiglight_section/game-room.jpg",
      title: "Modern open‑plan layouts",
    },
    {
      icon: "/heiglight_section/play.jpg",
      title: "Premium yet affordable finishes",
    },
    {
      icon: "/heiglight_section/sauna.jpg",
      title: "Smart space utilisation",
    },
  ],
  linkText: "How we build",
  linkUrl: "/how-we-build",
};
