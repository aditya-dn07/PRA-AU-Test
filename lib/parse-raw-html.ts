/**
 * Parses raw HTML string and extracts meta tags and other head elements
 * Returns an object that can be used with Next.js metadata API
 */
export function parseRawHTMLForMetadata(rawHtml: string): {
  verification?: { google?: string };
  other?: Record<string, string | string[]>;
} {
  if (!rawHtml || typeof rawHtml !== "string") {
    return {};
  }

  const other: Record<string, string | string[]> = {};
  let googleVerification: string | undefined;

  // Use regex to extract meta tags
  // Match: <meta name="..." content="..." /> or <meta name='...' content='...' />
  // Also handle attributes in any order
  const metaNameRegex = /<meta\s+([^>]*?)\s*\/?>/gi;
  let match;
  
  while ((match = metaNameRegex.exec(rawHtml)) !== null) {
    const attributes = match[1];
    
    // Extract name, property, or http-equiv
    const nameMatch = attributes.match(/name=["']([^"']+)["']/i);
    const propertyMatch = attributes.match(/property=["']([^"']+)["']/i);
    const httpEquivMatch = attributes.match(/http-equiv=["']([^"']+)["']/i);
    const contentMatch = attributes.match(/content=["']([^"']+)["']/i);
    
    if (!contentMatch) continue;
    
    const content = contentMatch[1];
    
    if (nameMatch) {
      const name = nameMatch[1];
      
      // Metadata managed by Next.js must have exactly one source. HeadScripts
      // deliberately skips meta tags, so only retain values that are not
      // already represented by the typed metadata fields.
      if (name === "google-site-verification") {
        googleVerification = content;
      } else if (
        !["description", "keywords", "robots"].includes(name.toLowerCase()) &&
        !name.toLowerCase().startsWith("twitter:")
      ) {
        other[name] = content;
      }
    } else if (propertyMatch) {
      const property = propertyMatch[1];
      if (!property.toLowerCase().startsWith("og:")) {
        other[property] = content;
      }
    } else if (httpEquivMatch) {
      const httpEquiv = httpEquivMatch[1];
      other[httpEquiv] = content;
    }
  }

  const result: {
    verification?: { google?: string };
    other?: Record<string, string | string[]>;
  } = {};

  if (googleVerification) {
    result.verification = { google: googleVerification };
  }

  if (Object.keys(other).length > 0) {
    result.other = other;
  }

  return result;
}

