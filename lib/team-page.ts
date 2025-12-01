import { client } from "@/sanity/lib/client";

export interface TeamBannerSection {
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

export interface TeamMember {
  name?: string;
  role?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  phone?: string;
  email?: string;
}

export interface TeamExecutiveTeamSection {
  sectionTitle?: string;
  teamMembers?: TeamMember[];
}

export interface TeamPageData {
  bannerSection?: TeamBannerSection | null;
  executiveTeamSection?: TeamExecutiveTeamSection | null;
}

const TEAM_PAGE_QUERY = `{
  "bannerSection": *[_type == "teamBannerSection" && _id == "teamBannerSection"][0]{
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
  "executiveTeamSection": *[_type == "teamExecutiveTeamSection" && _id == "teamExecutiveTeamSection"][0]{
    sectionTitle,
    teamMembers[]{
      name,
      role,
      image{
        asset->{
          _id,
          _ref,
          url
        }
      },
      phone,
      email
    }
  }
}`;

export async function getTeamPageData(): Promise<TeamPageData | null> {
  try {
    const data = await client.fetch<TeamPageData>(TEAM_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Team page data:", error);
    return null;
  }
}


