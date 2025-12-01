import { client } from "@/sanity/lib/client";

export interface LatestBlogsSectionData {
  title?: string;
  subtitle?: string;
  selectedBlogIds?: number[];
  showAllBlogs?: boolean;
}

const LATEST_BLOGS_QUERY = `*[_type == "homeLatestBlogsSection" && _id == "homeLatestBlogsSection"][0]{
  title,
  subtitle,
  selectedBlogIds,
  showAllBlogs
}`;

export async function getLatestBlogsSection(): Promise<
  LatestBlogsSectionData | null
> {
  try {
    const data = await client.fetch<LatestBlogsSectionData>(
      LATEST_BLOGS_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching latest blogs section:", error);
    return null;
  }
}
