import { client } from "@/sanity/lib/client";

export interface TestimonialsSectionData {
  title?: string;
  testimonials?: Array<{
    name?: string;
    role?: string;
    content?: string;
  contentRich?: import("sanity").PortableTextBlock[];
    image?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    rating?: number;
  }>;
}

const TESTIMONIALS_QUERY = `*[_type == "homeTestimonialsSection" && _id == "homeTestimonialsSection"][0]{
  title,
  testimonials[]{
    name,
    role,
    content,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    rating
  }
}`;

export async function getTestimonialsSection(): Promise<
  TestimonialsSectionData | null
> {
  try {
    const data = await client.fetch<TestimonialsSectionData>(
      TESTIMONIALS_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching testimonials section:", error);
    return null;
  }
}
