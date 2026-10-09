export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";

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
