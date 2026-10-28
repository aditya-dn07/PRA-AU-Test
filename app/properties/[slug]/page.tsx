import RelatedPages from "@/components/RelatedPages";
import { getRelatedLinks } from "@/lib/related-links";
import { getGetInTouchSection } from "@/lib/get-in-touch-section";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import propertiesData from "@/data/properties.json";
import { notFound } from "next/navigation";
import Section1 from "@/components/properties/Section1";
import BuildUpdates from "@/components/properties/BuildUpdates";
import AboutProperty from "@/components/properties/AboutProperty";
import Townhouse from "@/components/properties/Townhouse";
import Neighborhood from "@/components/properties/Neighborhood";
import Distances from "@/components/properties/Distances";
import Process from "@/components/properties/Process";
import GetInTouch from "@/components/homepage/GetInTouch";
import Inquire from "@/components/properties/Inquire";
import {
  getPropertyBySlug,
  getPropertySEOSettings,
  Property,
} from "@/lib/properties";
import { getPropertiesInquireSection } from "@/lib/properties-inquire-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import {
  getPropertyStatusBadgeClasses,
  getPropertyStatusLabel,
} from "@/lib/property-status";
import {
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_TWITTER_SITE,
  SITE_NAME,
  SITE_URL,
  canonicalUrl,
} from "@/lib/seo-defaults";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const seoSettings = await getPropertySEOSettings(slug);
  const property = await getPropertyBySlug(slug);

  // Fallback to JSON if not found in Sanity
  let propertyTitle = property?.title;
  if (!propertyTitle) {
    const jsonProperty = propertiesData.properties.find((p) => {
      const propertySlug = p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "");
      return propertySlug === slug;
    });
    propertyTitle = jsonProperty?.title || "Property";
  }

  const title = seoSettings?.metaTitle || `${propertyTitle} | PRA Developments`;
  const description =
    seoSettings?.metaDescription ||
    `Explore ${propertyTitle} - Premium property development by PRA Developments in Perth.`;
  const canonical = canonicalUrl(`/properties/${slug}`, seoSettings?.canonicalUrl);
  const ogTitle = seoSettings?.ogTitle || title;
  const ogDescription = seoSettings?.ogDescription || description;
  const ogImageUrl = seoSettings?.ogImage
    ? getSanityImageUrl(seoSettings.ogImage)
    : property?.image || DEFAULT_SOCIAL_IMAGE.url;
  const ogImageAlt = seoSettings?.ogImageAltText || seoSettings?.ogImage?.alt || propertyTitle || title;

  return {
    title: title || undefined,
    description: description || undefined,
    keywords: seoSettings?.keywords?.filter(Boolean).join(", ") || undefined,
    alternates: canonical
      ? {
          canonical,
        }
      : undefined,
    robots: {
      index: seoSettings?.robotsIndex === "index" || seoSettings?.robotsIndex === undefined,
      follow: seoSettings?.robotsFollow === "follow" || seoSettings?.robotsFollow === undefined,
    },
    openGraph: {
      locale: "en_AU",
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              alt: ogImageAlt || undefined,
            },
          ]
        : undefined,
      url: canonical || `${SITE_URL}/properties/${slug}`,
      type: "website",
      siteName: SITE_NAME,
    },
    twitter: {
      card:
        (seoSettings?.twitterCardType as "summary" | "summary_large_image" | "app" | "player") ||
        "summary_large_image",
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: ogImageUrl ? [ogImageUrl] : undefined,
      site: seoSettings?.twitterSite || DEFAULT_TWITTER_SITE,
      creator: seoSettings?.twitterCreator || undefined,
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const getInTouchData = await getGetInTouchSection();

  // Try to fetch from Sanity first
  let property: Property | null = await getPropertyBySlug(slug);

  // Fallback to JSON if not found in Sanity
  if (!property) {
    const jsonProperty = propertiesData.properties.find((p) => {
      const propertySlug = p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "");
      return propertySlug === slug;
    });

    if (!jsonProperty) {
      notFound();
    }

    // Map JSON property to Property interface
    property = {
      id: jsonProperty.id,
      title: jsonProperty.title,
      image: jsonProperty.image,
      status: jsonProperty.status,
      specs: jsonProperty.specs,
      units: jsonProperty.units,
      about: jsonProperty.about,
      neighborhoodimage: jsonProperty.neighborhoodimage,
      neighborhoodtext: jsonProperty.neighborhoodtext,
      images: jsonProperty.images,
      Restaurants: jsonProperty.Restaurants,
      Shopping: jsonProperty.Shopping,
      Landmarks: jsonProperty.Landmarks,
      RecreationalActivities: jsonProperty.RecreationalActivities,
      CityLinksAndTransportation: jsonProperty.CityLinksAndTransportation,
      bannerBackground: "/properties/banner-bg.jpg",
    };
  }

  // Get banner background image from property or use default
  const bannerBackground =
    property.bannerBackground || "/properties/banner-bg.jpg";

  const [seoSettings, inquireSection] = await Promise.all([
    getPropertySEOSettings(slug),
    getPropertiesInquireSection(),
  ]);

  const relatedPages = await getRelatedLinks("property", slug);

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />
      
      {/* Banner Section */}
      <section
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center gap-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl urw-bold text-white text-center px-4">
            {property.title}
          </h1>
          <span
            className={`inline-flex px-4 py-1.5 rounded-full text-sm urw-bold ${getPropertyStatusBadgeClasses(property.status)}`}
          >
            {getPropertyStatusLabel(property.status)}
          </span>
        </div>
        
        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>
          
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <Link href="/properties" className="block relative group">
              <span className="relative z-10">Properties</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-300">{property.title}</span>
          </nav>
        </div>
      </section>

      {/* Section1 Component */}
      <Section1 property={property} />
      
      {/* AboutProperty Component */}
      <AboutProperty property={property} />

      {/* Build Updates Section */}
      <BuildUpdates property={property} />

      {/* Townhouse Component */}
      <Townhouse />

      {/* Neighborhood Component */}
      <Neighborhood property={property} />

      {/* Distances Component */}
      <Distances property={property} />

      {/* Process Component */}
      <Process />

      <GetInTouch initialData={getInTouchData} />

      <Inquire
        propertiesLabel={inquireSection.propertiesLabel}
        propertiesLink={inquireSection.propertiesLink}
        portfolioLabel={inquireSection.portfolioLabel}
        portfolioLink={inquireSection.portfolioLink}
        inquireEmail={inquireSection.inquireEmail}
      />

          <RelatedPages links={relatedPages} />
    </>
  );
}
