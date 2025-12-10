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
import seoPages from "@/data/SEOpages.json";
import { notFound } from "next/navigation";
import faqData from "@/data/faq.json";
import {
  getSEOPageBySlug,
  getAllSEOPageSlugs,
  SEOPageData,
  convertSEOAndOtherPageToMetadata,
} from "@/lib/seo-pages";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { Metadata } from "next";
import PageStructuredData from "@/components/SEO/PageStructuredData";

type Banner = {
  title: string;
  heading: string;
};

type WhyBuyCard = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type WhyBuySection = {
  heading: string;
  subHeading?: string;
  introText?: string;
  cards?: Array<WhyBuyCard>;
};

type BoldVision = {
  heading: string;
  text: string;
};

type LivingInCC = {
  smallHeading: string;
  mainHeading: string;
  bodyText: string;
  imageSrc: string;
  imageAlt: string;
};

type FAQSection = {
  page: keyof typeof faqData;
};

type SEOPage = {
  pageSlug: string;
  banner: Banner;
  whyBuy?: WhyBuySection;
  boldVision: BoldVision;
  livingInCC: LivingInCC;
  faq: FAQSection;
};

type SEOPages = {
  pages: Array<SEOPage>;
};

type PageParams = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  // Try to fetch from Sanity first
  const sanitySlugs = await getAllSEOPageSlugs();
  if (sanitySlugs && sanitySlugs.length > 0) {
    return sanitySlugs
      .filter(
        (slug): slug is string => typeof slug === "string" && slug.length > 0
      )
      .map((slug) => ({ slug: String(slug) }));
  }

  // Fallback to JSON if Sanity has no data
  const pages = (seoPages as SEOPages).pages as
    | Array<{ pageSlug: string }>
    | undefined;
  if (!pages || pages.length === 0) return [];
  return pages
    .filter((p) => p.pageSlug && typeof p.pageSlug === "string")
    .map((p) => ({ slug: String(p.pageSlug) }));
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;

  const pageData = await getSEOPageBySlug(slug);
  let content: SEOPage | null = null;

  if (!pageData) {
    const pages = (seoPages as SEOPages).pages;
    content = pages.find((p) => p.pageSlug === slug) || null;
  }

  const fallbackTitle =
    pageData?.bannerSection?.heading || content?.banner.heading;
  const fallbackDescription =
    pageData?.boldVisionSection?.text || content?.boldVision.text;

  return convertSEOAndOtherPageToMetadata(
    pageData,
    fallbackTitle,
    fallbackDescription
  );
}

export default async function SEOSlugPage({ params }: PageParams) {
  const { slug } = await params;

  // Try to fetch from Sanity first
  let pageData: SEOPageData | null = await getSEOPageBySlug(slug);

  // Fallback to JSON if not found in Sanity
  let content: SEOPage | null = null;
  if (!pageData) {
    const pages = (seoPages as SEOPages).pages;
    content = pages.find((p) => p.pageSlug === slug) || null;
    if (!content) {
      notFound();
    }
  }

  // Determine banner data
  const bannerTitle =
    pageData?.bannerSection?.title || content?.banner.title || "";
  const bannerHeading =
    pageData?.bannerSection?.heading || content?.banner.heading || "";
  const bannerBackground = pageData?.bannerSection?.backgroundImage
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : "/footer/banner-bg.webp";

  // Determine BoldVision data
  const boldVisionHeading =
    pageData?.boldVisionSection?.heading || content?.boldVision.heading || "";
  const boldVisionText =
    pageData?.boldVisionSection?.text || content?.boldVision.text || "";

  // Determine LivingInCC data
  const livingInCCSmallHeading =
    pageData?.livingInCCSection?.smallHeading ||
    content?.livingInCC.smallHeading ||
    "LIVING IN CHRISTCHURCH";
  const livingInCCMainHeading =
    pageData?.livingInCCSection?.mainHeading ||
    content?.livingInCC.mainHeading ||
    "";
  const livingInCCBodyText =
    pageData?.livingInCCSection?.bodyText || content?.livingInCC.bodyText || "";
  const livingInCCImageSrc =
    pageData?.livingInCCSection?.imageSrc || content?.livingInCC.imageSrc || "";
  const livingInCCImageAlt =
    pageData?.livingInCCSection?.imageAlt ||
    content?.livingInCC.imageAlt ||
    "Christchurch landscape";

  // Determine WhyBuy data
  const whyBuyHeading =
    pageData?.whyBuySection?.heading ||
    content?.whyBuy?.heading ||
    `Why Buy ${bannerHeading}`;
  const whyBuySubHeading =
    pageData?.whyBuySection?.subHeading ||
    content?.whyBuy?.subHeading ||
    `Smart reasons to choose ${bannerHeading}`;
  const whyBuyIntroText =
    pageData?.whyBuySection?.introText || content?.whyBuy?.introText;
  const whyBuyCardsRaw =
    pageData?.whyBuySection?.cards || content?.whyBuy?.cards;
  // Filter and transform SEOWhyBuyCard[] to WhyBuyCard[] by ensuring all required fields are present
  const whyBuyCards: Array<WhyBuyCard> | undefined = whyBuyCardsRaw
    ? whyBuyCardsRaw
        .filter(
          (card): card is WhyBuyCard =>
            card.title !== undefined &&
            card.description !== undefined &&
            card.imageSrc !== undefined &&
            card.imageAlt !== undefined
        )
        .map((card) => ({
          title: card.title!,
          description: card.description!,
          imageSrc: card.imageSrc!,
          imageAlt: card.imageAlt!,
        }))
    : undefined;

  // Determine FAQ data
  let faqPage: keyof typeof faqData = "general";
  let faqCustomTitle: string | undefined;
  let faqCustomQuestions:
    | Array<{ id: number; question: string; answer: string }>
    | undefined;

  if (pageData?.faqSection) {
    if (pageData.faqSection.faqType === "predefined") {
      faqPage =
        (pageData.faqSection.pageIdentifier as keyof typeof faqData) ||
        content?.faq.page ||
        "general";
    } else if (pageData.faqSection.faqType === "custom") {
      faqPage = content?.faq.page || "general"; // Still need a page for fallback
      faqCustomTitle = pageData.faqSection.customTitle;
      faqCustomQuestions = pageData.faqSection.customQuestions;
    }
  } else {
    faqPage = content?.faq.page || "general";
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
      <Properties />
      <ContactUs />
      <LivingInCC
        smallHeading={livingInCCSmallHeading}
        mainHeading={livingInCCMainHeading}
        bodyText={livingInCCBodyText}
        imageSrc={livingInCCImageSrc}
        imageAlt={livingInCCImageAlt}
      />
      <BenefitsProperties />
      <WhyBuy
        heading={whyBuyHeading}
        subHeading={whyBuySubHeading}
        introText={whyBuyIntroText}
        cards={whyBuyCards}
      />
      <FAQ
        page={faqPage}
        customTitle={faqCustomTitle}
        customQuestions={faqCustomQuestions}
      />
      <GetInTouch />
    </div>
  );
}
