import { SITE_URL } from "./seo-defaults";

export function relativeInternalHref(href: string): string {
  try {
    const url = new URL(href);
    const productionHost = new URL(SITE_URL).hostname.replace(/^www\./, "");
    if (/^https?:$/.test(url.protocol) && url.hostname.replace(/^www\./, "") === productionHost) {
      return `${url.pathname}${url.search}${url.hash}`;
    }
  } catch { /* Relative URLs and non-URL content stay as supplied. */ }
  return href;
}

export function normalizeCMSLinks<T>(value: T): T {
  if (Array.isArray(value)) return value.map(normalizeCMSLinks) as T;
  if (!value || typeof value !== "object") return value;
  const result: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    const isLink = key === "url" || key === "href" || key === "link" || /(?:link|linkurl|ctaurl|href)$/i.test(key);
    result[key] = isLink && typeof item === "string" ? relativeInternalHref(item) : normalizeCMSLinks(item);
  }
  if (typeof result.url === "string" && result.url.startsWith("/") && !result.url.startsWith("//") && "isExternal" in result) result.isExternal = false;
  return result as T;
}
