import { client } from "@/sanity/lib/client";

export interface HomeProperty {
  _id: string;
  slug: string;
  title: string;
  status: "for-sale" | "sold-out";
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

const PROPERTIES_FOR_SALE_QUERY = `*[_type == "property" && propertyDetails.status == "for-sale"]${BASE_PROPERTIES_PROJECTION}`;

const PROPERTIES_SOLD_OUT_QUERY = `*[_type == "property" && propertyDetails.status == "sold-out"]${BASE_PROPERTIES_PROJECTION}`;

export async function getPropertiesForSale(): Promise<HomeProperty[]> {
  try {
    const data = await client.fetch<HomeProperty[]>(PROPERTIES_FOR_SALE_QUERY);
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

