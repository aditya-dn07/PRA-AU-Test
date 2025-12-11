import { client } from "@/sanity/lib/client";

export interface BlogContentBlock {
  type: "heading" | "paragraph" | "image";
  level?: number;
  text?: string;
  src?: string;
  alt?: string;
  caption?: string;
}

export interface BlogSummary {
  slug: string;
  title: string;
  image: string;
  excerpt?: string;
}

export interface Blog extends BlogSummary {
  content: BlogContentBlock[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
      alt?: string;
    };
    ogImageAltText?: string;
    twitterCardType?: string;
    twitterSite?: string;
    twitterCreator?: string;
    robotsIndex?: string;
    robotsFollow?: string;
    structuredData?: string;
  };
}

const ALL_BLOGS_QUERY = `*[_type == "blog"] | order(publishedAt desc, _createdAt desc) {
  "slug": slug.current,
  title,
  excerpt,
  "image": mainImage.asset->url
}`;

const BLOG_BY_SLUG_QUERY = `*[_type == "blog" && slug.current == $slug][0]{
  "slug": slug.current,
  title,
  excerpt,
  "image": mainImage.asset->url,
  content[]{
    type,
    level,
    text,
    "src": select(
      type == "image" => image.asset->url,
      null
    ),
    alt,
    caption
  },
  seo{
    metaTitle,
    metaDescription,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage{
      asset->{
        _id,
        _ref,
        url
      },
      alt
    },
    ogImageAltText,
    twitterCardType,
    twitterSite,
    twitterCreator,
    robotsIndex,
    robotsFollow,
    structuredData
  }
}`;

const LATEST_BLOGS_SECTION_WITH_BLOGS_QUERY = `{
  "section": *[_type == "homeLatestBlogsSection" && _id == "homeLatestBlogsSection"][0]{
    title,
    subtitle,
    showAllBlogs,
    selectedBlogs[]->{
      "slug": slug.current,
      title,
      "image": mainImage.asset->url
    }
  },
  "allBlogs": *[_type == "blog"] | order(publishedAt desc, _createdAt desc)[0...10]{
    "slug": slug.current,
    title,
    "image": mainImage.asset->url
  }
}`;

export interface LatestBlogsSectionData {
  title?: string;
  subtitle?: string;
  blogs: BlogSummary[];
}

export async function getAllBlogs(): Promise<BlogSummary[]> {
  const data = await client.fetch<BlogSummary[]>(ALL_BLOGS_QUERY);
  return data ?? [];
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const data = await client.fetch<Blog | null>(BLOG_BY_SLUG_QUERY, { slug });
  return data ?? null;
}

export async function getLatestBlogsSection(): Promise<LatestBlogsSectionData> {
  const { section, allBlogs } = await client.fetch<{
    section: {
      title?: string;
      subtitle?: string;
      showAllBlogs?: boolean;
      selectedBlogs?: BlogSummary[];
    } | null;
    allBlogs: BlogSummary[];
  }>(LATEST_BLOGS_SECTION_WITH_BLOGS_QUERY);

  const title = section?.title ?? "Our Latest Blogs";
  const subtitle = section?.subtitle;

  let blogs: BlogSummary[] = [];

  if (section?.showAllBlogs) {
    blogs = allBlogs ?? [];
  } else if (section?.selectedBlogs && section.selectedBlogs.length > 0) {
    blogs = section.selectedBlogs;
  } else {
    blogs = allBlogs ?? [];
  }

  return {
    title,
    subtitle,
    blogs,
  };
}


