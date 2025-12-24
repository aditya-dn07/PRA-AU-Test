import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BenefitsProperties from "@/components/footer-pages/BenifitsProperties";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";
import WhyBuy from "@/components/footer-pages/WhyBuy";

import { notFound } from "next/navigation";
import faqData from "@/data/faq.json";
import {
  getSEOPageBySlug,
  getAllSEOPageSlugs,
  SEOPageData,
  convertSEOAndOtherPageToMetadata,
  SEOWhyBuyCard,
} from "@/lib/seo-pages";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { Metadata } from "next";
import PageStructuredData from "@/components/SEO/PageStructuredData";

type WhyBuyCard = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type PageParams = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const sanitySlugs = await getAllSEOPageSlugs();
  if (!sanitySlugs || sanitySlugs.length === 0) return [];

  return sanitySlugs
    .filter(
      (slug): slug is string => typeof slug === "string" && slug.length > 0
    )
    .map((slug) => ({ slug: String(slug) }));
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;

  const pageData = await getSEOPageBySlug(slug);

  const fallbackTitle = pageData?.bannerSection?.heading;
  const fallbackDescription = pageData?.boldVisionSection?.text;

  return convertSEOAndOtherPageToMetadata(
    pageData,
    fallbackTitle,
    fallbackDescription
  );
}

export default async function SEOSlugPage({ params }: PageParams) {
  const { slug } = await params;

  const pageData = await getSEOPageBySlug(slug);

  if (!pageData) {
    notFound();
  }

  // Determine banner data
  const bannerTitle = pageData.bannerSection?.title || "";
  const bannerHeading = pageData.bannerSection?.heading || "";
  const bannerBackground = pageData.bannerSection?.backgroundImage
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : "/footer/banner-bg.webp";

  // Determine BoldVision data
  const boldVisionHeading = pageData.boldVisionSection?.heading || "";
  const boldVisionText = pageData.boldVisionSection?.text || "";

  // Determine LivingInCC data
  const livingInCCSmallHeading =
    pageData.livingInCCSection?.smallHeading || "LIVING IN CHRISTCHURCH";
  const livingInCCMainHeading = pageData.livingInCCSection?.mainHeading || "";
  const livingInCCBodyText = pageData.livingInCCSection?.bodyText;
  const livingInCCDisplayType =
    pageData.livingInCCSection?.displayType || "image";
  const livingInCCImageSrc = pageData.livingInCCSection?.image
    ? getSanityImageUrl(pageData.livingInCCSection.image)
    : "";
  const livingInCCImageAlt =
    pageData.livingInCCSection?.imageAlt || "Christchurch landscape";
  const livingInCCMapIframeUrl = pageData.livingInCCSection?.mapIframeUrl;

  // Determine Properties section data
  const propertiesSmallHeading = pageData.propertiesSection?.smallHeading;
  const propertiesMainHeading = pageData.propertiesSection?.mainHeading;

  // Determine ContactUs section data
  const contactUsSmallHeading = pageData.contactUsSection?.smallHeading;
  const contactUsHeading = pageData.contactUsSection?.heading;
  const contactUsEmail = pageData.contactUsSection?.email;
  const contactUsPhone = pageData.contactUsSection?.phone;
  const contactUsImagesRaw = pageData.contactUsSection?.images;
  // Transform SEOContactUsImage[] to ContactUsImage[] format
  type ContactUsImage = {
    image?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    direction?: string;
  };
  const contactUsImages: Array<ContactUsImage> | undefined = contactUsImagesRaw
    ? contactUsImagesRaw
        .filter(
          (img): img is ContactUsImage =>
            img.image !== undefined && img.image.asset !== undefined
        )
        .map((img) => ({
          image: img.image,
          direction: img.direction || "EAST",
        }))
    : undefined;

  // Determine GetInTouch section data
  const getInTouchHeading = pageData.getInTouchSection?.heading;
  const getInTouchDescription = pageData.getInTouchSection?.description;

  // Determine Strengths section data
  const strengthsSmallHeading = pageData.strengthsSection?.smallHeading;
  const strengthsMainHeading = pageData.strengthsSection?.mainHeading;
  const strengthsCardsRaw = pageData.strengthsSection?.cards;
  // Filter and transform SEOStrengthsCard[] to StrengthsCard[] by ensuring all required fields are present
  type StrengthsCard = {
    title?: string;
    description?: string;
    icon?: string;
  };
  const strengthsCards: Array<StrengthsCard> | undefined = strengthsCardsRaw
    ? strengthsCardsRaw
        .filter(
          (card): card is StrengthsCard =>
            card.title !== undefined &&
            card.description !== undefined &&
            card.description.trim().length > 0
        )
        .map((card) => ({
          title: card.title!,
          description: card.description!,
          icon: card.icon || "default",
        }))
    : undefined;

  // Determine WhyBuy data
  const whyBuyHeading =
    pageData.whyBuySection?.heading || `Why Buy ${bannerHeading}`;
  const whyBuySubHeading = pageData.whyBuySection?.subHeading || ``;
  const whyBuyIntroText = pageData.whyBuySection?.introText;
  const whyBuyCardsRaw = pageData.whyBuySection?.cards;
  // Filter and transform SEOWhyBuyCard[] to WhyBuyCard[] by ensuring all required fields are present
  const whyBuyCards: Array<WhyBuyCard> | undefined = whyBuyCardsRaw
    ? whyBuyCardsRaw
        .filter(
          (card: SEOWhyBuyCard): card is SEOWhyBuyCard =>
            card.title !== undefined &&
            card.description !== undefined &&
            card.image !== undefined &&
            card.image.asset !== undefined &&
            card.imageAlt !== undefined
        )
        .map((card: SEOWhyBuyCard) => ({
          title: card.title!,
          description: card.description!,
          imageSrc: getSanityImageUrl(card.image!),
          imageAlt: card.imageAlt!,
        }))
    : undefined;

  // Determine FAQ data
  let faqPage: keyof typeof faqData = "general";
  let faqCustomTitle: string | undefined;
  let faqCustomQuestions:
    | Array<{ id: number; question: string; answer: string }>
    | undefined;

  if (pageData.faqSection) {
    if (pageData.faqSection.faqType === "predefined") {
      faqPage =
        (pageData.faqSection.pageIdentifier as keyof typeof faqData) ||
        "general";
    } else if (pageData.faqSection.faqType === "custom") {
      faqPage = "general"; // Fallback page for custom FAQ
      faqCustomTitle = pageData.faqSection.customTitle;
      faqCustomQuestions = pageData.faqSection.customQuestions;
    }
  }

  return (
    <div>
      <PageStructuredData
        structuredData={pageData?.seoSettings?.structuredData}
      />
      <Navbar />
      <Banner
        title={bannerTitle}
        heading={bannerHeading}
        backgroundImage={bannerBackground}
      />
      <BoldVision heading={boldVisionHeading} text={boldVisionText} />
      <Properties
        smallHeading={propertiesSmallHeading}
        mainHeading={propertiesMainHeading}
      />
      <ContactUs
        smallHeading={contactUsSmallHeading}
        heading={contactUsHeading}
        email={contactUsEmail}
        phone={contactUsPhone}
        images={contactUsImages}
      />
      {pageData.livingInCCSection?.showSection !== false && (
        <LivingInCC
          smallHeading={livingInCCSmallHeading}
          mainHeading={livingInCCMainHeading}
          bodyText={livingInCCBodyText}
          displayType={livingInCCDisplayType}
          imageSrc={livingInCCImageSrc}
          imageAlt={livingInCCImageAlt}
          mapIframeUrl={livingInCCMapIframeUrl}
        />
      )}
      <BenefitsProperties
        smallHeading={strengthsSmallHeading}
        mainHeading={strengthsMainHeading}
        cards={strengthsCards}
      />
      {pageData.whyBuySection?.showSection !== false && (
        <WhyBuy
          heading={whyBuyHeading}
          subHeading={whyBuySubHeading}
          introText={whyBuyIntroText}
          cards={whyBuyCards}
        />
      )}
      <FAQ
        page={faqPage}
        customTitle={faqCustomTitle}
        customQuestions={faqCustomQuestions}
      />
      <GetInTouch
        heading={getInTouchHeading}
        description={getInTouchDescription}
      />
    </div>
  );
}
