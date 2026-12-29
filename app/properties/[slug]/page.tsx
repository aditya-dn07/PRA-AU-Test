import RelatedPages from "@/components/RelatedPages";
import { getRelatedLinks } from "@/lib/related-links";
import { getGetInTouchSection } from "@/lib/get-in-touch-section";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import propertiesData from "@/data/properties.json";
import { notFound } from "next/navigation";
import PropertyVideo from "@/components/properties/PropertyVideo";
import PropertyGrid from "@/components/properties/PropertyGrid";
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
  getPropertiesForSale,
  getPropertyBySlug,
  getPropertySEOSettings,
  Property,
} from "@/lib/properties";
import { getPropertiesInquireSection } from "@/lib/properties-inquire-section";
import { getSanityImageUrl, isSharedPropertyBannerImage, PERTH_LISTINGS_IMAGE } from "@/lib/sanity-image";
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

// Rounded straight-line kilometres from the Acton address point and the midpoint
// of both Knutsford address points. Source details are in the QA report.
const rivervaleAmenityDistances = new Map([
  ["203-acton-avenue", { forum: 0.9, oasis: 0.8, bus: 0.8 }],
  ["147-149-knutsford-ave", { forum: 0.8, oasis: 0.5, bus: 0.7 }],
]);

function correctActonSuburb(about: Property["about"]): Property["about"] {
  const correct = (text: string) => text.replace("in the heart of Belmont, Perth", "in Rivervale, Perth");
  if (typeof about === "string") return correct(about);
  return about?.map((block) => block._type === "block" && Array.isArray(block.children)
    ? { ...block, children: block.children.map((child: { text?: string }) =>
      typeof child.text === "string" ? { ...child, text: correct(child.text) } : child) }
    : block);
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

  if (isSharedPropertyBannerImage(property.image)) property = { ...property, image: "" };
  const configuredBanner = property.bannerBackground;
  const bannerBackground = configuredBanner && !isSharedPropertyBannerImage(configuredBanner)
    ? configuredBanner : PERTH_LISTINGS_IMAGE;

  const [seoSettings, inquireSection] = await Promise.all([
    getPropertySEOSettings(slug),
    getPropertiesInquireSection(),
  ]);

  const [relatedPages, availableProperties] = await Promise.all([
    getRelatedLinks("property", slug),
    getPropertiesForSale(),
  ]);
  const relatedProperties = availableProperties.filter((item) => item.slug !== slug).slice(0, 3);
  const comingSoon = property.status === "coming-soon";
  const isRivervaleProject = rivervaleAmenityDistances.has(slug);
  const mappedDistances = property.amenitiesVerified ? undefined : rivervaleAmenityDistances.get(slug);
  const neighbourhoodProperty = isRivervaleProject ? {
    ...property,
    neighborhoodtext: property.neighborhoodtext?.replace(/^Belmont offers\b/, "The City of Belmont offers"),
  } : property;
  const distancesProperty = mappedDistances ? {
    ...property,
    Restaurants: undefined,
    Shopping: [{ name: "Belmont Forum Shopping Centre", distance_km: mappedDistances.forum }],
    Landmarks: undefined,
    RecreationalActivities: [{ name: "Belmont Oasis Leisure Centre", distance_km: mappedDistances.oasis }],
    CityLinksAndTransportation: [{ name: "Belmont Forum bus stops (Wright Street)", distance_km: mappedDistances.bus }],
    distancesCardImages: undefined,
  } : slug === "5-perman-place" ? {
    ...property,
    Restaurants: property.Restaurants?.filter(({ name }) => !/rogues of rotherham/i.test(name)),
  } : property;

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />
      
      {/* Banner Section */}
      <section
        className="relative min-h-64 h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`,
        }}
      >
        <div className="absolute inset-0 grid place-items-center bg-black/40 px-4 pb-4 md:pb-0">
          <div className="relative flex flex-col items-center gap-2 text-center">
            <h1 className="text-balance text-3xl leading-none text-white urw-bold md:text-5xl lg:text-6xl">
              {property.title}
            </h1>
            <span
              className={`inline-flex whitespace-nowrap rounded-full px-4 py-1.5 text-sm urw-bold md:absolute md:top-full md:mt-3 ${getPropertyStatusBadgeClasses(property.status)}`}
            >
              {getPropertyStatusLabel(property.status)}
            </span>
          </div>
        </div>
        
        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>
          
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-2 px-4 text-center text-sm text-white">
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
            <span className="text-gray-300" aria-current="page">{property.title}</span>
          </nav>
        </div>
      </section>

      {/* Section1 Component */}
      <Section1 property={property} />
      
      {/* AboutProperty Component */}
      <AboutProperty property={slug === "203-acton-avenue"
        ? { ...property, about: correctActonSuburb(property.about) }
        : property} />

      {property.video && <PropertyVideo title={property.title} video={property.video} mainImage={property.image} />}

      {/* Build Updates Section */}
      <BuildUpdates property={property} />

      {/* Townhouse Component */}
      <Townhouse />

      {/* Neighborhood Component */}
      <Neighborhood property={neighbourhoodProperty} />

      {/* Distances Component */}
      <Distances property={distancesProperty} mappedDistances={Boolean(mappedDistances)} />

      {/* Process Component */}
      <Process />

      <GetInTouch initialData={getInTouchData} propertyTitle={property.title}
        purpose={comingSoon ? "register-interest" : "property-enquiry"} />

      <Inquire
        propertiesLabel={inquireSection.propertiesLabel}
        propertiesLink={inquireSection.propertiesLink}
        portfolioLabel={inquireSection.portfolioLabel}
        portfolioLink={inquireSection.portfolioLink}
        inquireEmail={inquireSection.inquireEmail}
      />

      {relatedProperties.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
          <h2 className="mb-6 text-3xl urw-bold">Related Australian Properties</h2>
          <PropertyGrid properties={relatedProperties} />
        </section>
      )}
      <RelatedPages links={relatedPages} />
    </>
  );
}
