/** True when `src` is a non-empty string (safe for Next/Image `src`). */
export function hasValidImageUrl(src: string | undefined | null): boolean {
  return typeof src === "string" && src.trim().length > 0;
}

export const PERTH_LISTINGS_IMAGE = "/wth/prop/5 Perman Place - PRA Development_files/Perman_Exterior_07-1.webp";

export function isSharedPropertyBannerImage(src?: string | null): boolean {
  return src === "/properties/banner-bg.jpg" || Boolean(src?.includes("1f714394475771eccab3526923cde78d5be486d8-1920x1079.jpg"));
}

// Helper function to get Sanity image URL
export function getSanityImageUrl(source: any): string {
  if (!source) {
    return "";
  }

  // Handle case when source IS the asset (has url or _ref at top level)
  if (source.url) return source.url;
  if (source.asset?.url) return source.asset.url;

  // Otherwise construct from reference
  const ref = source.asset?._ref ?? source._ref;
  if (!ref) {
    return "";
  }
  
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  
  if (!projectId || !dataset) {
    return "";
  }
  
  // Extract image ID from reference (format: image-{hash}-{width}x{height}-{format})
  // CDN expects {hash}-{width}x{height}.{format} (dot before format, not hyphen)
  const imageId = ref
    .replace(/^image-/, "")
    .replace(/-([a-z0-9]+)$/i, ".$1");

  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${imageId}`;
}
