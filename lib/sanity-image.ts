// Helper function to get Sanity image URL
export function getSanityImageUrl(source: any): string {
  if (!source) {
    return "";
  }
  
  // If asset has a direct URL from the query, use it
  if (source.asset?.url) {
    return source.asset.url;
  }
  
  // Otherwise construct from reference
  const ref = source.asset?._ref;
  if (!ref) {
    return "";
  }
  
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  
  if (!projectId || !dataset) {
    return "";
  }
  
  // Extract image ID from reference (format: image-{hash}-{width}x{height}-{format})
  const imageId = ref.replace(/^image-/, "");
  
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${imageId}`;
}
