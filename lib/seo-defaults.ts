// Preview hosts serve the Australian pages under their original public canonicals.
export const SITE_URL = "https://pradevelopments.com.au";

export function canonicalUrl(path: string, override?: string): string {
  const site = new URL(SITE_URL);
  const fallback = new URL(path, site);
  let pathname = fallback.pathname;
  if (override) {
    try {
      const candidate = new URL(override, site);
      const hostname = candidate.hostname.replace(/^www\./i, "");
      if (/^https?:$/.test(candidate.protocol) && hostname === site.hostname && !candidate.port) {
        pathname = candidate.pathname;
      }
    } catch {
      // Use the page's own URL when a CMS override is malformed.
    }
  }
  return `${site.origin}${pathname === "/" ? "" : pathname.replace(/\/+$/, "")}`;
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
