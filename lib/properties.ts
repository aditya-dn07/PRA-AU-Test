import { filterAustralianProperties } from "@/lib/property-filters";
import { getRichField } from "@/lib/rich-text";
import { client } from "@/sanity/lib/client";
import { getSanityImageUrl, isSharedPropertyBannerImage } from "@/lib/sanity-image";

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
  market?: string;
  city?: string;
  suburb?: string;
  propertyType?: string;
  buyerTypes?: string[];
  investmentEligible?: boolean;
  underConstruction?: boolean;
  turnkey?: boolean;
  offPlan?: boolean;
  bedroomOptions?: number[];
  zeroParkingConfirmed?: boolean;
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
  market, city, suburb, propertyType, buyerTypes, investmentEligible, turnkey, offPlan,
  "underConstruction": propertyDetails.underConstruction,
  "bedroomOptions": propertyDetails.units[bedroom > 0].bedroom,
  "zeroParkingConfirmed": count(propertyDetails.units[carpark == 0 && zeroParkingConfirmed == true]) > 0,
  "mainImage": propertyDetails.mainImage{
    asset->{
      _id,
      _ref,
      url
    }
  },
  "specs": propertyDetails.specs
}`;

const AU_INVENTORY_QUERY = `*[_type == "property" && defined(slug.current) && propertyDetails.status in ["for-sale", "coming-soon", "sold-out"]]${BASE_PROPERTIES_PROJECTION} | order(_createdAt desc)`;

export async function getAustralianInventory(): Promise<HomeProperty[] | null> {
  try {
    const properties = await client.fetch<HomeProperty[] | null>(AU_INVENTORY_QUERY);
    return properties === null ? null : filterAustralianProperties(properties).map((property) =>
      isSharedPropertyBannerImage(getSanityImageUrl(property.mainImage))
        ? { ...property, mainImage: undefined }
        : property
    );
  } catch (error) {
    console.error("Error fetching Australian property inventory:", error);
    return null;
  }
}

export async function getPropertiesForSale(): Promise<HomeProperty[]> {
  return (await getAustralianInventory() ?? []).filter((property) => property.status !== "sold-out");
}

export async function getSoldOutProperties(): Promise<HomeProperty[]> {
  return filterAustralianProperties(await getAustralianInventory() ?? [], { status: "sold-out" });
}

export interface PropertyUnit {
  name: string;
  bedroom?: number;
  bathroom?: number;
  carpark?: number;
  floorArea?: number;
  price?: number;
  zeroParkingConfirmed?: boolean;
  brochureUrl?: string;
  bookingAvailable?: boolean;
}

type Amenity = { name: string; distance_km?: number };

function mapAmenities(entries?: Array<{ name?: string; distance_km?: number }>): Amenity[] | undefined {
  return entries?.flatMap(({ name, distance_km }) => {
    const label = name?.trim();
    if (!label || /^(?:landmarks?|restaurants?|shopping|recreation|transport(?:ation)?|tbd|coming soon|n\/?a)$/i.test(label)) return [];
    return [{ name: label, distance_km: typeof distance_km === "number" && distance_km > 0 ? distance_km : undefined }];
  });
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
  units: PropertyUnit[];
  bookingAvailable?: boolean;
  video?: { url: string; poster?: string; captions?: string };
  amenitiesVerified?: boolean;
  about?: string | any[]; // Can be string (legacy) or array of blocks (rich text)
  neighborhoodimage?: string;
  neighborhoodtext?: string;
  images?: string[];
  Restaurants?: Amenity[];
  Shopping?: Amenity[];
  Landmarks?: Amenity[];
  RecreationalActivities?: Amenity[];
  CityLinksAndTransportation?: Amenity[];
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
    bookingAvailable?: boolean;
    amenitiesVerified?: boolean;
    video?: { url?: string; poster?: string; captions?: string };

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
      zeroParkingConfirmed?: boolean;
      brochure?: { url?: string; mimeType?: string };
      bookingAvailable?: boolean;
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
      mimeType?: string;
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
    bookingAvailable,
    amenitiesVerified,
    video{
      "url": file.asset->url,
      "poster": poster.asset->url,
      "captions": captions.asset->url
    },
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
      price,
      zeroParkingConfirmed,
      bookingAvailable,
      "brochure": brochure.asset->{url, mimeType}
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
      url,
      mimeType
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

// These three Acton construction references match the existing 3 Holmes Hanover Lane,
// Halswell archive. Keep the source records and exclude the reused photos from Acton.
const actonHalswellImageIds = new Set([
  "image-12408205ce7a727aae73c024c3b385d1e4477da1-600x500-webp",
  "image-931bd70a141dd2fe2059558caec15be712bcc9c2-600x500-webp",
  "image-3116baa46bd24640dd316cfdd16d8a12d592f03a-600x500-webp",
]);

function getSanityBrochureUrl(asset?: { url?: string; mimeType?: string }): string | undefined {
  const url = asset?.url?.trim();
  if (!url) return undefined;

  try {
    const { protocol, pathname, username, password } = new URL(url);
    if (protocol !== "https:" || username || password) return undefined;
    const mimeType = asset?.mimeType?.trim().toLowerCase();
    const isPdf = mimeType ? mimeType === "application/pdf" : /\.pdf$/i.test(pathname);
    return isPdf ? url : undefined;
  } catch {
    return undefined;
  }
}

export async function getPropertyBySlug(
  slug: string
): Promise<Property | null> {
  try {
    const sanityProperty = await client.fetch<SanityProperty | null>(
      PROPERTY_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 0 } }
    );

    if (!sanityProperty) {
      return null;
    }

    const video = sanityProperty.propertyDetails?.video;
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
      bookingAvailable: sanityProperty.propertyDetails?.bookingAvailable,
      video: video?.url ? { url: video.url, poster: video.poster, captions: video.captions } : undefined,
      amenitiesVerified: sanityProperty.propertyDetails?.amenitiesVerified,
      units:
        sanityProperty.propertyDetails?.units?.map((unit) => ({
          name: unit.name || "",
          bedroom: unit.bedroom ?? undefined,
          bathroom: unit.bathroom ?? undefined,
          carpark: unit.carpark ?? undefined,
          floorArea: unit.floorArea ?? undefined,
          price: unit.price ?? undefined,
          zeroParkingConfirmed: unit.zeroParkingConfirmed,
          brochureUrl: getSanityBrochureUrl(unit.brochure),
          bookingAvailable: unit.bookingAvailable ?? undefined,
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
      Restaurants: mapAmenities(sanityProperty.distancesSection?.restaurants),
      Shopping: mapAmenities(sanityProperty.distancesSection?.shopping),
      Landmarks: mapAmenities(sanityProperty.distancesSection?.landmarks),
      RecreationalActivities: mapAmenities(sanityProperty.distancesSection?.recreationalActivities),
      CityLinksAndTransportation: mapAmenities(sanityProperty.distancesSection?.cityLinksAndTransportation),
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
      brochureUrl: getSanityBrochureUrl(sanityProperty.brochure?.asset),
      buildUpdatesSection: sanityProperty.buildUpdatesSection
        ? {
            content: sanityProperty.buildUpdatesSection.content || undefined,
      contentRich: getRichField(sanityProperty.buildUpdatesSection, "content"),
            images:
              sanityProperty.buildUpdatesSection.images
                ?.filter((img) => slug !== "203-acton-avenue" || !actonHalswellImageIds.has(img.image?.asset?._id ?? ""))
                .map((img) => ({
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
