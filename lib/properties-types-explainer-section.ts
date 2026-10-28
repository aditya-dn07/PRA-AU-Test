import { client } from "@/sanity/lib/client";

export interface PropertiesTypesExplainerSectionData {
  heading: string;
  townhousesDescription: string;
  townhousesDescriptionRich?: import("sanity").PortableTextBlock[];
  housesDescription: string;
  housesDescriptionRich?: import("sanity").PortableTextBlock[];
  availabilityNote: string;
  availabilityNoteRich?: import("sanity").PortableTextBlock[];
}

export async function getPropertiesTypesExplainerSection(): Promise<PropertiesTypesExplainerSectionData> {
  try {
    const query = `*[_type == "propertiesTypesExplainerSection"][0]{
      heading,
      townhousesDescription,
      housesDescription,
      availabilityNote
    }`;

    const data = await client.fetch<PropertiesTypesExplainerSectionData>(query);

    if (!data) {
      // Return default values if no data found
      return {
        heading: "What Types of Properties Do We Offer?",
        townhousesDescription:
          "Designed for low‑maintenance living with modern layouts and efficient use of space.",
        housesDescription:
          "Standalone homes with practical floor plans, premium finishes, and move‑in ready inclusions.",
        availabilityNote:
          "Availability depends on project and location. View individual listings for details.",
      };
    }

    return data;
  } catch (error) {
    console.error("Error fetching property types explainer section:", error);
    // Return default values on error
    return {
      heading: "What Types of Properties Do We Offer?",
      townhousesDescription:
        "Designed for low‑maintenance living with modern layouts and efficient use of space.",
      housesDescription:
        "Standalone homes with practical floor plans, premium finishes, and move‑in ready inclusions.",
      availabilityNote:
        "Availability depends on project and location. View individual listings for details.",
    };
  }
}
