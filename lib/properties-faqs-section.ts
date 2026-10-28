import { client } from "@/sanity/lib/client";

export interface FAQItem {
  question: string;
  answer: string;
  answerRich?: import("sanity").PortableTextBlock[];
}

export interface PropertiesFAQsSectionData {
  heading: string;
  faqs: FAQItem[];
}

const FAQS_QUERY = `*[_type == "propertiesFAQsSection" && _id == "propertiesFAQsSection"][0] {
  heading,
  faqs[] {
    question,
    answer
  }
}`;

export async function getPropertiesFAQsSection(): Promise<PropertiesFAQsSectionData | null> {
  try {
    const data = await client.fetch<PropertiesFAQsSectionData | null>(
      FAQS_QUERY
    );
    return data;
  } catch (error) {
    console.error("Failed to fetch properties FAQs section:", error);
    return null;
  }
}

// Fallback data
export const fallbackFAQsData: PropertiesFAQsSectionData = {
  heading: "Property FAQs",
  faqs: [
    {
      question: "Are all properties fixed price?",
      answer:
        "Yes. PRA Developments provides transparent, fixed pricing with inclusions clearly outlined.",
    },
    {
      question: "What is available right now?",
      answer:
        "Availability changes regularly. View current listings above or contact our team for the latest updates.",
    },
    {
      question: "Do you offer off‑the‑plan properties?",
      answer:
        "Yes. We clearly explain timelines, contracts, and protections before you proceed.",
    },
    {
      question: "Can I book a viewing?",
      answer:
        "Yes. Contact us to arrange inspections or receive full project details.",
    },
  ],
};
