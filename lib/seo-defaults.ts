export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au"
).trim().replace(/^http:\/\//i, "https://").replace(/^https:\/\/www\./i, "https://").replace(/\/+$/, "");

export function canonicalUrl(path: string, override?: string): string {
  const url = new URL(override || path, SITE_URL);
  url.protocol = "https:";
  url.hostname = url.hostname.replace(/^www\./i, "");
  return `${url.origin}${url.pathname === "/" ? "" : url.pathname.replace(/\/+$/, "")}`;
}

export const SITE_NAME = "PRA Developments";

/**
 * Guaranteed social preview fallback when a page has no image configured in
 * Sanity. Page-level images still take precedence.
 */
export const DEFAULT_SOCIAL_IMAGE = {
  url: `${SITE_URL}/homepage/hero.webp`,
  alt: "PRA Developments property development in Perth",
  width: 1600,
  height: 1063,
};

/**
 * Default account attribution for Twitter/X cards. Editors can override it in
 * each page's SEO settings in Sanity.
 */
export const DEFAULT_TWITTER_SITE = "@PRADevelopments";
