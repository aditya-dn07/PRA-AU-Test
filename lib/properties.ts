import { getRichField } from "@/lib/rich-text";
import { client } from "@/sanity/lib/client";
import { getSanityImageUrl } from "@/lib/sanity-image";

// Helper to extract plain text from block content or return string as-is
function extractTextFromPortableText(value: any): string | undefined {
  if (!value) {
    return undefined;
  }

  // If it's already a string, return it
  if (typeof value === "string") {
    return value;
  }

  // If it's an array (Portable Text blocks), extract text
  if (Array.isArray(value)) {
    return (
      value
        .map((block) => {
          if (block._type === "block" && block.children) {
            return block.children
              .map((child: any) => child.text || "")
              .join("");
          }
          return "";
        })
        .join(" ")
        .trim() || undefined
    );
  }

  // If it's an object (single block), try to extract text
  if (typeof value === "object" && value._type === "block" && value.children) {
    return (
      value.children
        .map((child: any) => child.text || "")
        .join("")
        .trim() || undefined
    );
  }

  return undefined;
}

export interface HomeProperty {
  _id: string;
  slug: string;
  title: string;
  status: "for-sale" | "sold-out" | "coming-soon";
  mainImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  specs?: {
    beds?: string;
    baths?: string;
    carparks?: string;
  };
}

const BASE_PROPERTIES_PROJECTION = `{
  _id,
  "slug": slug.current,
  "title": bannerSection.title,
  "status": propertyDetails.status,
  "mainImage": propertyDetails.mainImage{
    asset->{
      _id,
      _ref,
      url
    }
  },
  "specs": propertyDetails.specs
}`;

/** Live listings: for sale and coming soon (full detail pages, not sold). */
const PROPERTIES_ACTIVE_LISTINGS_QUERY = `*[_type == "property" && propertyDetails.status in ["for-sale", "coming-soon"]]${BASE_PROPERTIES_PROJECTION} | order(_createdAt desc)`;

const PROPERTIES_SOLD_OUT_QUERY = `*[_type == "property" && propertyDetails.status == "sold-out"]${BASE_PROPERTIES_PROJECTION} | order(_createdAt desc)`;

/** Completed (sold) and upcoming (coming soon) for the dedicated portfolio page. */
const PORTFOLIO_PROPERTIES_QUERY = `*[_type == "property" && propertyDetails.status in ["sold-out", "coming-soon"]]${BASE_PROPERTIES_PROJECTION} | order(_createdAt desc)`;

export async function getPropertiesForSale(): Promise<HomeProperty[]> {
  try {
    const data = await client.fetch<HomeProperty[]>(
      PROPERTIES_ACTIVE_LISTINGS_QUERY
    );
    return data || [];
  } catch (error) {
    console.error("Error fetching properties for sale:", error);
    return [];
  }
}

export async function getSoldOutProperties(): Promise<HomeProperty[]> {
  try {
    const data = await client.fetch<HomeProperty[]>(PROPERTIES_SOLD_OUT_QUERY);
    return data || [];
  } catch (error) {
    console.error("Error fetching sold out properties:", error);
    return [];
  }
}

/** Portfolio page: sold-out and coming-soon developments. */
export async function getPortfolioProperties(): Promise<HomeProperty[]> {
  try {
    const data = await client.fetch<HomeProperty[]>(
      PORTFOLIO_PROPERTIES_QUERY
    );
    return data || [];
  } catch (error) {
    console.error("Error fetching portfolio properties:", error);
    return [];
  }
}

// Full property interface matching the JSON structure
export interface Property {
  id: number;
  title: string;
  image: string;
  status: string;
  specs: {
    beds: string;
    baths: string;
    carparks: string;
  };
  units: Array<{
    name: string;
    bedroom: number;
    bathroom: number;
    carpark: number;
    floorArea: number;
    price: number;
  }>;
  about?: string | any[]; // Can be string (legacy) or array of blocks (rich text)
  neighborhoodimage?: string;
  neighborhoodtext?: string;
  images?: string[];
  Restaurants?: Array<{ name: string; distance_km: number }>;
  Shopping?: Array<{ name: string; distance_km: number }>;
  Landmarks?: Array<{ name: string; distance_km: number }>;
  RecreationalActivities?: Array<{ name: string; distance_km: number }>;
  CityLinksAndTransportation?: Array<{ name: string; distance_km: number }>;
  distancesCardImages?: {
    restaurants?: string;
    shopping?: string;
    landmarks?: string;
    recreation?: string;
    transportation?: string;
  };
  bannerBackground?: string;
  brochureUrl?: string;
  buildUpdatesSection?: {
    content?: any[];
  contentRich?: import("sanity").PortableTextBlock[]; // Portable text blocks
    images?: Array<{
      image?: string;
      category?: string;
      alt?: string;
    }>;
  };
}

// Property SEO Settings interface
export interface PropertySEOSettings {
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
  keywords?: string[];
}

// Sanity property data structure
interface SanityProperty {
  _id: string;
  slug: {
    current: string;
  };
  seoSettings?: PropertySEOSettings;
  bannerSection?: {
    title?: string;
    backgroundImage?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
  };
  propertyDetails?: {
    status?: string;
    mainImage?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    images?: Array<{
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    }>;
    specs?: {
      beds?: string;
      baths?: string;
      carparks?: string;
    };
    units?: Array<{
      name?: string;
      bedroom?: number;
      bathroom?: number;
      carpark?: number;
      floorArea?: number;
      price?: number;
    }>;
  };
  aboutSection?: {
    about?: string | any[]; // Can be string (legacy) or array of blocks (rich text)
  };
  neighborhoodSection?: {
    label?: string;
    heading?: string;
    description?: any; // Portable text blocks
    image?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    text?: string;
  textRich?: import("sanity").PortableTextBlock[]; // Legacy field for backward compatibility
  };
  distancesSection?: {
    restaurantsImage?: {
      asset?: { _id?: string; _ref?: string; url?: string };
    };
    shoppingImage?: {
      asset?: { _id?: string; _ref?: string; url?: string };
    };
    landmarksImage?: {
      asset?: { _id?: string; _ref?: string; url?: string };
    };
    recreationalActivitiesImage?: {
      asset?: { _id?: string; _ref?: string; url?: string };
    };
    cityLinksAndTransportationImage?: {
      asset?: { _id?: string; _ref?: string; url?: string };
    };
    restaurants?: Array<{ name?: string; distance_km?: number }>;
    shopping?: Array<{ name?: string; distance_km?: number }>;
    landmarks?: Array<{ name?: string; distance_km?: number }>;
    recreationalActivities?: Array<{ name?: string; distance_km?: number }>;
    cityLinksAndTransportation?: Array<{ name?: string; distance_km?: number }>;
  };
  brochure?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  buildUpdatesSection?: {
    content?: any[];
  contentRich?: import("sanity").PortableTextBlock[]; // Portable text blocks
    images?: Array<{
      image?: {
        asset?: {
          _id?: string;
          _ref?: string;
          url?: string;
        };
        alt?: string;
      };
      category?: string;
      alt?: string;
    }>;
  };
}

const PROPERTY_BY_SLUG_QUERY = `*[_type == "property" && slug.current == $slug][0]{
  _id,
  "slug": slug.current,
  seoSettings{
    title,
    description,
    keywords,
    ogImage{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  bannerSection{
    title,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  propertyDetails{
    status,
    mainImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    images[]{
      asset->{
        _id,
        _ref,
        url
      }
    },
    specs{
      beds,
      baths,
      carparks
    },
    units[]{
      name,
      bedroom,
      bathroom,
      carpark,
      floorArea,
      price
    }
  },
  aboutSection{
    about
  },
  neighborhoodSection{
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    text
  },
  distancesSection{
    restaurantsImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    shoppingImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    landmarksImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    recreationalActivitiesImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    cityLinksAndTransportationImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    restaurants[]{
      name,
      distance_km
    },
    shopping[]{
      name,
      distance_km
    },
    landmarks[]{
      name,
      distance_km
    },
    recreationalActivities[]{
      name,
      distance_km
    },
    cityLinksAndTransportation[]{
      name,
      distance_km
    }
  },
  brochure{
    asset->{
      _id,
      _ref,
      url
    }
  },
  buildUpdatesSection{
    content,
    images[]{
      image{
        asset->{
          _id,
          _ref,
          url
        },
        alt
      },
      category,
      alt
    }
  }
}`;

export async function getPropertySEOSettings(
  slug: string
): Promise<PropertySEOSettings | null> {
  try {
    const query = `*[_type == "property" && slug.current == $slug][0]{
      seoSettings{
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
        structuredData,
        keywords
      }
    }`;
    const data = await client.fetch<{
      seoSettings?: PropertySEOSettings;
    } | null>(query, { slug });
    return data?.seoSettings || null;
  } catch (error) {
    console.error("Error fetching property SEO settings:", error);
    return null;
  }
}

export async function getPropertyBySlug(
  slug: string
): Promise<Property | null> {
  try {
    const sanityProperty = await client.fetch<SanityProperty | null>(
      PROPERTY_BY_SLUG_QUERY,
      { slug }
    );

    if (!sanityProperty) {
      return null;
    }

    // Map Sanity data to Property interface
    const property: Property = {
      id: parseInt(sanityProperty._id.replace(/[^0-9]/g, "")) || 0,
      title: sanityProperty.bannerSection?.title || "",
      image:
        getSanityImageUrl(sanityProperty.propertyDetails?.mainImage) || "",
      status: sanityProperty.propertyDetails?.status || "for-sale",
      bannerBackground: sanityProperty.bannerSection?.backgroundImage
        ? getSanityImageUrl(sanityProperty.bannerSection.backgroundImage)
        : "/properties/banner-bg.jpg",
      specs: {
        beds: sanityProperty.propertyDetails?.specs?.beds || "",
        baths: sanityProperty.propertyDetails?.specs?.baths || "",
        carparks: sanityProperty.propertyDetails?.specs?.carparks || "",
      },
      units:
        sanityProperty.propertyDetails?.units?.map((unit) => ({
          name: unit.name || "",
          bedroom: unit.bedroom || 0,
          bathroom: unit.bathroom || 0,
          carpark: unit.carpark || 0,
          floorArea: unit.floorArea || 0,
          price: unit.price || 0,
        })) || [],
      about: sanityProperty.aboutSection?.about
        ? Array.isArray(sanityProperty.aboutSection.about)
          ? sanityProperty.aboutSection.about
          : typeof sanityProperty.aboutSection.about === "string"
            ? sanityProperty.aboutSection.about
            : extractTextFromPortableText(sanityProperty.aboutSection.about)
        : undefined,
      neighborhoodimage: sanityProperty.neighborhoodSection?.image
        ? getSanityImageUrl(sanityProperty.neighborhoodSection.image)
        : undefined,
      neighborhoodtext: extractTextFromPortableText(
        sanityProperty.neighborhoodSection?.text
      ),
      images:
        sanityProperty.propertyDetails?.images
          ?.map((img) => img.asset?.url || "")
          .filter((url) => url) || undefined,
      Restaurants:
        sanityProperty.distancesSection?.restaurants
          ?.map((r) => ({
            name: r.name || "",
            distance_km: r.distance_km || 0,
          }))
          .filter((r) => r.name) || undefined,
      Shopping:
        sanityProperty.distancesSection?.shopping
          ?.map((s) => ({
            name: s.name || "",
            distance_km: s.distance_km || 0,
          }))
          .filter((s) => s.name) || undefined,
      Landmarks:
        sanityProperty.distancesSection?.landmarks
          ?.map((l) => ({
            name: l.name || "",
            distance_km: l.distance_km || 0,
          }))
          .filter((l) => l.name) || undefined,
      RecreationalActivities:
        sanityProperty.distancesSection?.recreationalActivities
          ?.map((r) => ({
            name: r.name || "",
            distance_km: r.distance_km || 0,
          }))
          .filter((r) => r.name) || undefined,
      CityLinksAndTransportation:
        sanityProperty.distancesSection?.cityLinksAndTransportation
          ?.map((c) => ({
            name: c.name || "",
            distance_km: c.distance_km || 0,
          }))
          .filter((c) => c.name) || undefined,
      distancesCardImages: {
        restaurants: sanityProperty.distancesSection?.restaurantsImage
          ? getSanityImageUrl(sanityProperty.distancesSection.restaurantsImage)
          : undefined,
        shopping: sanityProperty.distancesSection?.shoppingImage
          ? getSanityImageUrl(sanityProperty.distancesSection.shoppingImage)
          : undefined,
        landmarks: sanityProperty.distancesSection?.landmarksImage
          ? getSanityImageUrl(sanityProperty.distancesSection.landmarksImage)
          : undefined,
        recreation: sanityProperty.distancesSection?.recreationalActivitiesImage
          ? getSanityImageUrl(
              sanityProperty.distancesSection.recreationalActivitiesImage
            )
          : undefined,
        transportation:
          sanityProperty.distancesSection?.cityLinksAndTransportationImage
            ? getSanityImageUrl(
                sanityProperty.distancesSection
                  .cityLinksAndTransportationImage
              )
            : undefined,
      },
      brochureUrl: sanityProperty.brochure?.asset?.url || undefined,
      buildUpdatesSection: sanityProperty.buildUpdatesSection
        ? {
            content: sanityProperty.buildUpdatesSection.content || undefined,
      contentRich: getRichField(sanityProperty.buildUpdatesSection, "content"),
            images:
              sanityProperty.buildUpdatesSection.images?.map((img) => ({
                image: img.image?.asset?.url || "",
                category: img.category || "Building",
                alt: img.alt || img.image?.alt || "",
              })) || undefined,
          }
        : undefined,
    };

    return property;
  } catch (error) {
    console.error("Error fetching property by slug:", error);
    return null;
  }
}
