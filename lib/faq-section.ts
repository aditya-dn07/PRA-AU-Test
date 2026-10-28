import { client } from "@/sanity/lib/client";

export interface FAQItem {
  question: string;
  answer: string;
  answerRich?: import("sanity").PortableTextBlock[];
}

export interface FAQSectionData {
  title: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  showAllFAQs: boolean;
  customFAQs?: FAQItem[];
}

const FAQ_QUERY = `*[_type == "homeFAQSection" && _id == "homeFAQSection"][0] {
  title,
  subtitle,
  showAllFAQs,
  customFAQs[] {
    question,
    answer
  }
}`;

export async function getFAQSection(): Promise<FAQSectionData | null> {
  try {
    const data = await client.fetch<FAQSectionData | null>(FAQ_QUERY);
    return data;
  } catch (error) {
    console.error("Failed to fetch FAQ section:", error);
    return null;
  }
}
