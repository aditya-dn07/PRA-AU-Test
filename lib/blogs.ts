import { client } from "@/sanity/lib/client";
import type { PortableTextBlock } from "sanity";

export interface BlogContentBlock {
  type: "heading" | "paragraph" | "image";
  level?: number;
  text?: string;
  textRich?: import("sanity").PortableTextBlock[];
  src?: string;
  alt?: string;
  caption?: string;
}

/** Category slugs used by the blog landing filter bar (UI-only, not indexable pages). */
export const BLOG_CATEGORY_FILTERS = [
  { label: "All Articles", value: "" },
  { label: "First‑Home Buyers", value: "first-home-buyers" },
  { label: "Townhouses", value: "townhouses" },
  { label: "Belmont & Perth Locations", value: "belmont-perth-locations" },
  { label: "Off‑the‑Plan", value: "off-the-plan" },
  { label: "Investment & Market Insights", value: "investment-market-insights" },
] as const;

export interface BlogSummary {
  slug: string;
  title: string;
  image: string;
  excerpt?: string;
  excerptRich?: import("sanity").PortableTextBlock[];
  category?: string;
}

/** One row in Section 5 (Why It Matters / Key Benefits): image left, optional yellow subheading + paragraph right. */
export interface BlogKeyBenefitItem {
  heading?: string;
  text?: string;
  textRich?: import("sanity").PortableTextBlock[];
  image?: string;
}

export interface BlogKeyBenefitsSection {
  title?: string;
  items?: BlogKeyBenefitItem[];
}

/** One block in Section 6 (Key Features / Checklist): H3 + points/description + image. */
export interface BlogKeyFeatureItem {
  heading?: string;
  points?: string[];
  description?: string | PortableTextBlock[];
  image?: string;
}

export interface BlogKeyFeaturesSection {
  title?: string;
  items?: BlogKeyFeatureItem[];
}

/** One block in Section 7 (Limitations / Considerations): accordion item with title, body, icon. */
export interface BlogLimitationItem {
  title?: string;
  body?: string;
  bodyRich?: import("sanity").PortableTextBlock[];
  icon?: "warning" | "wrench" | "info" | "none";
}

export interface BlogLimitationsSection {
  title?: string;
  intro?: string;
  introRich?: import("sanity").PortableTextBlock[];
  items?: BlogLimitationItem[];
}

/** One card in Section 8 (How to Get the Most Value / Tips): icon, title, description. */
export interface BlogTipItem {
  title?: string;
  description?: string | PortableTextBlock[];
  icon?: string;
}

export interface BlogTipsSection {
  title?: string;
  items?: BlogTipItem[];
}

/** Section 9 (Conclusion): heading + body in a distinct styled block. */
export interface BlogConclusionSection {
  title?: string;
  body?: string;
  bodyRich?: import("sanity").PortableTextBlock[];
}

/** Section 10 (Author / Business Info): company name, address, email, phone, services link. */
export interface BlogAuthorBusinessBlock {
  companyName?: string;
  address?: string;
  email?: string;
  phone?: string;
  servicesLinkUrl?: string;
  servicesLinkLabel?: string;
}

/** One item in Section 11 (Related Blog Links): slug and title from referenced blog. */
export interface BlogRelatedLink {
  slug?: string;
  title?: string;
}

export interface Blog extends BlogSummary {
  publishedAt?: string;
  _updatedAt?: string;
  /** When true, main article body uses `bodyRichText` (Portable Text). When false, uses structured `content` blocks. */
  useRichTextBody?: boolean;
  /** Resolved Portable Text from Sanity (images include `url`). */
  bodyRichText?: unknown[] | null;
  content: BlogContentBlock[];
  contentRich?: import("sanity").PortableTextBlock[];
  keyBenefitsSection?: BlogKeyBenefitsSection | null;
  keyFeaturesSection?: BlogKeyFeaturesSection | null;
  limitationsSection?: BlogLimitationsSection | null;
  tipsSection?: BlogTipsSection | null;
  conclusionSection?: BlogConclusionSection | null;
  authorBusinessBlock?: BlogAuthorBusinessBlock | null;
  relatedBlogLinks?: BlogRelatedLink[] | null;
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

const ALL_BLOGS_QUERY = `*[_type == "blog" && isPublished != false] | order(publishedAt desc, _createdAt desc) {
  "slug": slug.current,
  title,
  excerpt,
  category,
  "image": mainImage.asset->url
}`;

const BLOG_BY_SLUG_QUERY = `*[_type == "blog" && slug.current == $slug && isPublished != false][0]{
  publishedAt,
  _updatedAt,
  "slug": slug.current,
  title,
  excerpt,
  "image": mainImage.asset->url,
  useRichTextBody,
  "bodyRichText": bodyRichText[]{
    ...,
    markDefs[]{..., _type == "internalLink" => {"slug": reference->slug.current, "documentType": reference->_type}},
    _type == "image" => {
      _type,
      _key,
      alt,
      caption,
      "url": asset->url
    }
  },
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
  keyBenefitsSection{
    title,
    items[]{
      heading,
      text,
      "image": image.asset->url
    }
  },
  keyFeaturesSection{
    title,
    items[]{
      heading,
      points,
      description,
      "image": image.asset->url
    }
  },
  limitationsSection{
    title,
    intro,
    items[]{
      title,
      body,
      icon
    }
  },
  tipsSection{
    title,
    items[]{
      title,
      description,
      "icon": icon.asset->url
    }
  },
  conclusionSection{
    title,
    body
  },
  authorBusinessBlock{
    companyName,
    address,
    email,
    phone,
    servicesLinkUrl,
    servicesLinkLabel
  },
  "relatedBlogLinks": relatedBlogLinks[]->{
    "slug": slug.current,
    title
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
    selectedBlogs[@->isPublished != false]->{
      "slug": slug.current,
      title,
      "image": mainImage.asset->url
    }
  },
  "allBlogs": *[_type == "blog" && isPublished != false] | order(publishedAt desc, _createdAt desc)[0...10]{
    "slug": slug.current,
    title,
    "image": mainImage.asset->url
  },
  "featuredBlogs": *[_type == "blog" && featured == true && isPublished != false] | order(publishedAt desc, _createdAt desc)[0...3]{
    "slug": slug.current,
    title,
    "image": mainImage.asset->url
  }
}`;

export interface LatestBlogsSectionData {
  title?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  blogs: BlogSummary[];
}

export async function getAllBlogs(): Promise<BlogSummary[]> {
  try {
    const data = await client.fetch<BlogSummary[]>(ALL_BLOGS_QUERY);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching all blogs:", error);
    return [];
  }
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  try {
    const data = await client.fetch<Blog | null>(BLOG_BY_SLUG_QUERY, { slug });
    return data ?? null;
  } catch (error) {
    console.error("Error fetching blog by slug:", error);
    return null;
  }
}

const LATEST_BLOGS_IMAGE_FALLBACK = "/blogs/banner-bg.webp";

export async function getLatestBlogsSection(): Promise<LatestBlogsSectionData> {
  try {
    const raw = await client.fetch<{
      section: {
        title?: string;
        subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
        showAllBlogs?: boolean;
        selectedBlogs?: BlogSummary[];
      } | null;
      allBlogs: BlogSummary[];
      featuredBlogs: BlogSummary[];
    }>(LATEST_BLOGS_SECTION_WITH_BLOGS_QUERY);

    if (!raw) {
      return {
        title: "Our Latest Blogs",
        subtitle: undefined,
        blogs: [],
      };
    }

    const { section, allBlogs, featuredBlogs } = raw;

    const title = section?.title ?? "Our Latest Blogs";
    const subtitle = section?.subtitle;

    let blogs: BlogSummary[] = [];

    // Prioritise featured blogs for homepage Latest Blogs section
    if (featuredBlogs && featuredBlogs.length > 0) {
      blogs = featuredBlogs;
    } else if (section?.showAllBlogs) {
      blogs = allBlogs ?? [];
    } else if (section?.selectedBlogs && section.selectedBlogs.length > 0) {
      blogs = section.selectedBlogs;
    } else {
      blogs = allBlogs ?? [];
    }

    // Ensure each blog has a valid image (use main image from Sanity, fallback if missing)
    blogs = blogs
      .filter((b) => b?.slug)
      .map((b) => ({
        ...b,
        title: b.title ?? "Blog",
        image: b.image || LATEST_BLOGS_IMAGE_FALLBACK,
      }));

    // Dedupe by slug so the same blog never appears twice (e.g. duplicate in selectedBlogs)
    const seenSlugs = new Set<string>();
    const deduped = blogs.filter((b) => {
      const slug = b?.slug;
      if (!slug || seenSlugs.has(slug)) return false;
      seenSlugs.add(slug);
      return true;
    });

    // Home page shows max 3 latest blogs to avoid layout overflow / overlap with FAQ
    const HOME_LATEST_BLOGS_MAX = 3;
    const cappedBlogs = deduped.slice(0, HOME_LATEST_BLOGS_MAX);

    return {
      title,
      subtitle,
      blogs: cappedBlogs,
    };
  } catch (error) {
    console.error("Error fetching latest blogs section:", error);
    return {
      title: "Our Latest Blogs",
      subtitle: undefined,
      blogs: [],
    };
  }
}

const FEATURED_BLOGS_QUERY = `*[_type == "blog" && featured == true && isPublished != false] | order(publishedAt desc, _createdAt desc)[0...3]{
  "slug": slug.current,
  title,
  excerpt,
  "image": mainImage.asset->url
}`;

/** Featured blogs shown at top of /blogs page (max 3). When a blog is featured it is excluded from the main grid to avoid showing it twice. */
export async function getFeaturedBlogs(): Promise<BlogSummary[]> {
  try {
    const data = await client.fetch<BlogSummary[]>(FEATURED_BLOGS_QUERY);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching featured blogs:", error);
    return [];
  }
}

