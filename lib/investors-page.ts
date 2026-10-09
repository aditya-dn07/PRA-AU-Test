import { client } from "@/sanity/lib/client";
import type { PortableTextBlock } from "sanity";

export interface InvestorsBannerSection {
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

export interface InvestorsHeroSection {
  tagline?: string;
  heading?: string;
  body?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export interface InvestorsOpportunitiesSection {
  sectionHeading?: string;
  sectionDescription?: string;
  searchHeading?: string;
  locationLabel?: string;
  bedroomsLabel?: string;
  priceRangeLabel?: string;
  featuredHeading?: string;
  featuredIntro?: string;
  featuredItems?: string[];
  featuredClosing?: string;
  formTitle?: string;
}

export interface InvestorsWhyInvestBenefit {
  title?: string;
  description?: string | PortableTextBlock[];
}

export interface InvestorsWhyInvestSection {
  tagline?: string;
  heading?: string;
  introParagraph?: string;
  benefits?: InvestorsWhyInvestBenefit[];
  closingParagraph?: string;
  showImagePanel?: boolean;
  panelImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  panelHeading?: string;
  panelText?: string;
}

export interface InvestorsHowItWorksStep {
  title?: string;
  description?: string | PortableTextBlock[];
}

export interface InvestorsHowItWorksSection {
  sectionLabel?: string;
  heading?: string;
  steps?: InvestorsHowItWorksStep[];
}

export interface InvestorsWhoInvestmentForItem {
  title?: string;
  description?: string | PortableTextBlock[];
}

export interface InvestorsWhoInvestmentForSection {
  ctaHeading?: string;
  ctaButtonText?: string;
  ctaButtonLink?: string;
  sectionHeading?: string;
  sectionIntro?: string;
  items?: InvestorsWhoInvestmentForItem[];
  closingText?: string;
}

export interface InvestorsDevelopmentApproachSection {
  heading?: string;
  introParagraph?: string;
  approachIncludesLabel?: string;
  items?: string[];
  closingParagraph?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export interface InvestorsRiskManagementSection {
  heading?: string;
  introParagraph?: string;
  focusLabel?: string;
  items?: string[];
  closingParagraph?: string;
}

export interface InvestorsFAQItem {
  question?: string;
  answer?: string;
}

export interface InvestorsFAQSection {
  title?: string;
  items?: InvestorsFAQItem[];
}

export interface InvestorsTestimonialItem {
  name?: string;
  role?: string;
  content?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  rating?: number;
}

export interface InvestorsTestimonialsSection {
  title?: string;
  subtitle?: string;
  testimonials?: InvestorsTestimonialItem[];
}

export interface InvestorsBuildValueSection {
  heading?: string;
  introParagraph?: string;
  cta1Text?: string;
  cta1Link?: string;
  cta2Text?: string;
  cta2Link?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export interface InvestorsPageData {
  bannerSection?: InvestorsBannerSection | null;
  heroSection?: InvestorsHeroSection | null;
  opportunitiesSection?: InvestorsOpportunitiesSection | null;
  whyInvestSection?: InvestorsWhyInvestSection | null;
  howItWorksSection?: InvestorsHowItWorksSection | null;
  whoInvestmentForSection?: InvestorsWhoInvestmentForSection | null;
  developmentApproachSection?: InvestorsDevelopmentApproachSection | null;
  riskManagementSection?: InvestorsRiskManagementSection | null;
  investorsFAQSection?: InvestorsFAQSection | null;
  investorsTestimonialsSection?: InvestorsTestimonialsSection | null;
  buildValueSection?: InvestorsBuildValueSection | null;
}

const INVESTORS_PAGE_QUERY = `{
  "bannerSection": *[_type == "investorsBannerSection" && _id == "investorsBannerSection"][0]{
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
  "heroSection": *[_type == "investorsHeroSection" && _id == "investorsHeroSection"][0]{
    tagline,
    heading,
    body,
    ctaText,
    ctaLink,
    secondaryCtaText,
    secondaryCtaLink
  },
  "opportunitiesSection": *[_type == "investorsOpportunitiesSection" && _id == "investorsOpportunitiesSection"][0]{
    sectionHeading,
    sectionDescription,
    searchHeading,
    locationLabel,
    bedroomsLabel,
    priceRangeLabel,
    featuredHeading,
    featuredIntro,
    featuredItems,
    featuredClosing,
    formTitle
  },
  "whyInvestSection": *[_type == "investorsWhyInvestSection" && _id == "investorsWhyInvestSection"][0]{
    tagline,
    heading,
    introParagraph,
    benefits[]{
      title,
      description
    },
    closingParagraph,
    showImagePanel,
    panelImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    panelHeading,
    panelText
  },
  "howItWorksSection": *[_type == "investorsHowItWorksSection" && _id == "investorsHowItWorksSection"][0]{
    sectionLabel,
    heading,
    steps[]{
      title,
      description
    }
  },
  "whoInvestmentForSection": *[_type == "investorsWhoInvestmentForSection" && _id == "investorsWhoInvestmentForSection"][0]{
    ctaHeading,
    ctaButtonText,
    ctaButtonLink,
    sectionHeading,
    sectionIntro,
    items[]{
      title,
      description
    },
    closingText
  },
  "developmentApproachSection": *[_type == "investorsDevelopmentApproachSection" && _id == "investorsDevelopmentApproachSection"][0]{
    heading,
    introParagraph,
    approachIncludesLabel,
    items,
    closingParagraph,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  "riskManagementSection": *[_type == "investorsRiskManagementSection" && _id == "investorsRiskManagementSection"][0]{
    heading,
    introParagraph,
    focusLabel,
    items,
    closingParagraph
  },
  "investorsFAQSection": *[_type == "investorsFAQSection" && _id == "investorsFAQSection"][0]{
    title,
    items[]{
      question,
      answer
    }
  },
  "investorsTestimonialsSection": *[_type == "investorsTestimonialsSection" && _id == "investorsTestimonialsSection"][0]{
    title,
    subtitle,
    testimonials[]{
      name,
      role,
      content,
      image{
        asset->{
          _id,
          _ref,
          url
        }
      },
      rating
    }
  },
  "buildValueSection": *[_type == "investorsBuildValueSection" && _id == "investorsBuildValueSection"][0]{
    heading,
    introParagraph,
    cta1Text,
    cta1Link,
    cta2Text,
    cta2Link,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    }
  }
}`;

export async function getInvestorsPageData(): Promise<InvestorsPageData | null> {
  try {
    const data = await client.fetch<InvestorsPageData>(INVESTORS_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching Investors page data:", error);
    return null;
  }
}
