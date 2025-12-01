import { client } from "@/sanity/lib/client";

export interface MediaBannerSection {
  title?: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  breadcrumbLabel?: string;
}

export interface MediaCardItem {
  title?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  link?: string;
  description?: string;
}

export interface MediaCardsSection {
  mediaItems?: MediaCardItem[];
}

export interface MediaPageData {
  bannerSection?: MediaBannerSection;
  cardsSection?: MediaCardsSection;
}

const MEDIA_PAGE_QUERY = `{
  "bannerSection": *[_type == "mediaBannerSection" && _id == "mediaBannerSection"][0]{
    title,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel
  },
  "cardsSection": *[_type == "mediaCardsSection" && _id == "mediaCardsSection"][0]{
    mediaItems[]{
      title,
      image{
        asset->{
          _id,
          _ref,
          url
        }
      },
      link,
      description
    }
  }
}`;

export async function getMediaPageData(): Promise<MediaPageData | null> {
  try {
    const data = await client.fetch<MediaPageData>(MEDIA_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching Media page data:", error);
    return null;
  }
}

