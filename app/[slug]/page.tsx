import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Footer from "@/components/Footer";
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

export function generateStaticParams() {
  const pages = (seoPages as SEOPages).pages as
    | Array<{ pageSlug: string }>
    | undefined;
  if (!pages || pages.length === 0) return [];
  return pages.map((p) => ({ slug: p.pageSlug }));
}

export default async function SEOSlugPage({ params }: PageParams) {
  const { slug } = await params;
  const pages = (seoPages as SEOPages).pages;
  const content = pages.find((p) => p.pageSlug === slug);
  if (!content) {
    notFound();
  }

  return (
    <div>
      <Navbar />
      <Banner title={content.banner.title} heading={content.banner.heading} />
      <BoldVision
        heading={content.boldVision.heading}
        text={content.boldVision.text}
      />
      <Properties />
      <ContactUs />
      <LivingInCC
        smallHeading={content.livingInCC.smallHeading}
        mainHeading={content.livingInCC.mainHeading}
        bodyText={content.livingInCC.bodyText}
        imageSrc={content.livingInCC.imageSrc}
        imageAlt={content.livingInCC.imageAlt}
      />
      <BenefitsProperties />
      <WhyBuy
        heading={content.whyBuy?.heading ?? `Why Buy ${content.banner.heading}`}
        subHeading={
          content.whyBuy?.subHeading ??
          `Smart reasons to choose ${content.banner.heading}`
        }
        introText={content.whyBuy?.introText}
        cards={content.whyBuy?.cards}
      />
      <FAQ page={content.faq.page} />
      <GetInTouch />
      <Footer />
    </div>
  );
}
