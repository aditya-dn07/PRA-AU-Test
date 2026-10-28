"use client";
import { getRichField } from "@/lib/rich-text";

import Navbar from "@/components/Navbar";
import NewsLetter from "@/components/NewsLetter";
import Testimonials from "@/components/Testimonials";
import {
  AboutPageData,
  AboutContentParagraph,
  type AboutSalesProcessStep,
} from "@/lib/about-page";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GoArrowRight } from "react-icons/go";
import RichTextRenderer from "@/components/RichTextRenderer";

interface AboutPageClientProps {
  data: AboutPageData | null;
}

// Dummy content when Sanity data is missing – matches "Who we are" design
const DUMMY_PARAGRAPH_RIGHT =
  "Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating across Perth, Australia. Founded by Ali and his two sons, Paiman and Arman, our trio combines a wealth of entrepreneurial experience with a shared passion for delivering the best real estate experiences possible. With a background of owning and managing several successful businesses overseas, we bring a global perspective and deep expertise to every project we undertake. Our number one focus is our customers. We believe that real estate is more than just property—it's about building communities and forging lasting relationships. That's why we are committed to understanding your unique needs and exceeding your expectations at every turn.";
const DUMMY_PARAGRAPH_BELOW =
  "At PRA Developments, we specialize in developing premium quality homes in sought-after locations only. We meticulously select projects that offer the highest standards of living, ensuring that each home we build is a masterpiece of design and functionality. Our commitment to quality means we pay attention to every detail, from the materials we choose to the craftsmanship we employ. Join us at PRA Developments as we continue to shape the landscapes of Perth, Australia, delivering quality, integrity, and unparalleled service in all that we do.";

const DEFAULT_SALES_PROCESS_STEPS: AboutSalesProcessStep[] = [
  {
    title: "Contact",
    description:
      "At this stage, you will be able to get in touch with us regarding any of our upcoming properties that are advertised. We have many upcoming projects that you can enquire about.",
  },
  {
    title: "Sales Agreement",
    description:
      "Once you have decided on the right property for you, the next step is to write a sales agreement with our agent (offer). We recommend your solicitor to look over the agreement before you sign any documents to ensure that you fully understand the terms and conditions of the agreement. You can then ask the agent to add any conditions or alterations that your solicitor has recommended to your offer/agreement for us to consider.",
  },
  {
    title: "Conditions Satisfied",
    description:
      "If you chose to add conditions to your agreement eg. Finance, Insurance or Due Diligence clauses. These will need to be satisfied by the agreed date in the sales agreement (offer). Once you have satisfied these conditions your solicitor will confirm the contract as unconditional with our solicitor. The agreed deposit amount in the sales agreement is now due to be paid.",
  },
  {
    title: "Settlement Day",
    description:
      "This is the day that the remaining balance of funds for the property is paid. Once we have the confirmation, our agent will release the keys to you so you can move in and enjoy your new home. This generally happens 10 working days from the code of compliance and/or title being issued. You are also entitled to do a 'pre settlement inspection' within 3 working days of settlement taking place to make sure everything is as it should be.",
  },
];

// Sales process step icon paths – from /properties/process and /properties/townhouse
const SALES_PROCESS_ICON_PATHS: Record<string, string> = {
  contact: "/properties/process/1.svg",
  agreement: "/properties/townhouse/2.svg",
  check: "/properties/townhouse/3.svg",
  settlement: "/properties/process/4.svg",
};

function SalesProcessIcon({
  name,
  stepTitle,
}: {
  name?: string;
  stepTitle?: string;
}) {
  const key = (name || "").toLowerCase();
  const path =
    SALES_PROCESS_ICON_PATHS[key] ??
    (stepTitle === "Sales Agreement"
      ? SALES_PROCESS_ICON_PATHS.agreement
      : stepTitle === "Conditions Satisfied"
        ? SALES_PROCESS_ICON_PATHS.check
        : stepTitle === "Settlement Day"
          ? SALES_PROCESS_ICON_PATHS.settlement
          : SALES_PROCESS_ICON_PATHS.contact);
  return (
    <Image
      src={path}
      alt=""
      width={96}
      height={96}
      className="w-20 h-20 md:w-24 md:h-24 object-contain text-zinc-700"
      aria-hidden
    />
  );
}

// Removed renderParagraphs as we now use RichTextRenderer

export default function AboutPageClient({ data }: AboutPageClientProps) {
  const firstSectionRef = useRef(null);
  const secondSectionRef = useRef(null);
  const salesProcessRef = useRef(null);
  const promiseRef = useRef(null);
  const buttonRef = useRef(null);

  const firstSectionInView = useInView(firstSectionRef, {
    once: true,
    margin: "-100px",
  });
  const secondSectionInView = useInView(secondSectionRef, {
    once: true,
    margin: "-100px",
  });
  const salesProcessInView = useInView(salesProcessRef, {
    once: true,
    margin: "-100px",
  });
  const promiseInView = useInView(promiseRef, {
    once: true,
    margin: "-100px",
  });
  const buttonInView = useInView(buttonRef, {
    once: true,
    margin: "-100px",
  });

  const banner = data?.bannerSection;
  const twoImages = data?.twoImageSection;
  const content = data?.contentSection;
  const salesProcess = data?.salesProcessSection;
  const promise = data?.promiseSection;
  const cta = data?.ctaSection;
  const salesProcessSteps =
    salesProcess?.steps?.length ?
      salesProcess.steps
    : DEFAULT_SALES_PROCESS_STEPS;

  const bannerBgUrl =
    banner?.backgroundImage?.asset?.url ?? "/about/banner-bg.webp";
  const leftImageUrl =
    twoImages?.leftImage?.asset?.url ?? "/about/about1.webp";
  const rightImageUrl =
    twoImages?.rightImage?.asset?.url ?? "/about/about2.webp";
  const mainImageUrl =
    content?.mainImage?.asset?.url ?? "/about/aboutus-home.webp";
  const promiseImageUrl =
    promise?.image?.asset?.url ?? "/about/aboutus-home2.webp";

  return (
    <div className="overflow-x-clip">
      <Navbar />

      {/* Banner Section */}
      <section
        className="relative min-h-[30vh] md:min-h-[50vh] w-full bg-cover bg-center bg-no-repeat py-16 md:py-24"
        style={{
          backgroundImage: `url('${bannerBgUrl}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {banner?.title ?? "About Us"}
          </h1>
        </div>

        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6" />

          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
            <span className="text-gray-300">/</span>
            <span>{banner?.breadcrumbLabel ?? "About Us"}</span>
          </nav>
        </div>
      </section>

      {/* Two Image Section */}
      <section ref={firstSectionRef} className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Image */}
            <motion.div
              className="relative h-[250px] md:h-[440px] overflow-hidden"
              initial={{ x: -100, opacity: 0 }}
              animate={
                firstSectionInView
                  ? { x: 0, opacity: 1 }
                  : { x: -100, opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Image
                src={leftImageUrl}
                alt={
                  twoImages?.leftImageAlt ??
                  "Construction site with team members"
                }
                height={440}
                width={640}
                className="object-cover"
              />
            </motion.div>

            {/* Right Image */}
            <motion.div
              className="relative h-[250px] md:h-[440px] overflow-hidden"
              initial={{ x: 100, opacity: 0 }}
              animate={
                firstSectionInView
                  ? { x: 0, opacity: 1 }
                  : { x: 100, opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Image
                src={rightImageUrl}
                alt={
                  twoImages?.rightImageAlt ??
                  "Team working in modern office setting"
                }
                height={440}
                width={640}
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRA Developments – Who we are Section - REDESIGNED TO MATCH IMAGE */}
      <section
        ref={secondSectionRef}
        className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* LEFT COLUMN */}
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              animate={secondSectionInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Section Header with Yellow Bar */}
              <div>
                <div className="inline-block mb-4">
                  <p className="text-[11px] tracking-[0.3em] font-bold text-zinc-900 uppercase">
                    {content?.smallTitle ?? "PRA DEVELOPMENTS"}
                  </p>
                  <div className="h-[4px] w-full bg-[#ffcb05] mt-1" />
                </div>

                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight leading-tight urw-bold">
                  {content?.heading ?? "Who we are"}
                </h2>
              </div>

              {/* Image and Experience Block - Horizontal Layout */}
              <div className="flex items-center gap-6 md:gap-8">
                {/* Landscape Image */}
                <div className="relative w-[55%] aspect-[16/11] overflow-hidden flex-shrink-0">
                  <Image
                    src={mainImageUrl}
                    alt={content?.mainImageAlt ?? "About PRA"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 55vw, 25vw"
                  />
                </div>

                {/* Vertical Divider */}
                <div className="w-[1px] h-32 md:h-40 bg-zinc-300 flex-shrink-0" />

                {/* Experience Number */}
                <div className="flex flex-col justify-center flex-shrink-0">
                  <div className="flex items-start">
                    <span className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-800 leading-none">
                      {content?.experienceNumber ?? 4}
                    </span>
                    <span className="text-2xl md:text-3xl font-bold text-zinc-800 mt-1">
                      +
                    </span>
                  </div>
                  <div className="mt-1">
                    <p className="text-[10px] md:text-[11px] font-bold tracking-[0.25em] text-zinc-800 uppercase leading-tight">
                      YEARS
                    </p>
                    <p className="text-[10px] md:text-[11px] font-bold tracking-[0.25em] text-zinc-800 uppercase leading-tight">
                      EXPERIENCE
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN - Welcome Text */}
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              animate={secondSectionInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex items-start pt-0 lg:pt-12"
            >
              {content?.paragraphs && content.paragraphs.filter((p: any) => p.text?.trim().length > 0 || p._type === 'block').length > 0 ? (
                <RichTextRenderer
                  content={content.paragraphs}
                  paragraphClassName="text-[1.0625rem] md:text-[1.25rem] leading-relaxed text-zinc-700 sentient-light mb-4 last:mb-0"
                />
              ) : (
                <p className="text-[1.0625rem] md:text-[1.25rem] leading-relaxed text-zinc-700 sentient-light">
                  {DUMMY_PARAGRAPH_RIGHT}
                </p>
              )}
            </motion.div>
          </div>

          {/* Bottom Paragraph Section - Full Width */}
          <motion.div
            className="mt-16 md:mt-20"
            initial={{ y: 40, opacity: 0 }}
            animate={secondSectionInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {content?.additionalParagraphs && content.additionalParagraphs.filter((p: any) => p.text?.trim().length > 0 || p._type === 'block').length > 0 ? (
              <RichTextRenderer
                content={content.additionalParagraphs}
                paragraphClassName="text-[1.0625rem] md:text-[1.25rem] leading-relaxed text-zinc-700 sentient-light mb-4 last:mb-0"
              />
            ) : (
              <p className="text-[1.0625rem] md:text-[1.25rem] leading-relaxed text-zinc-700 sentient-light">
                {DUMMY_PARAGRAPH_BELOW}
              </p>
            )}
          </motion.div>

          <motion.div
            ref={buttonRef}
            className="flex justify-center mt-12"
            initial={{ y: 50, opacity: 0 }}
            animate={
              buttonInView
                ? { y: 0, opacity: 1 }
                : { y: 50, opacity: 0 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Link
              href={content?.ctaButtonLink ?? cta?.buttonLink ?? "/contact-us"}
              className="bg-[#ffcb05] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase flex items-center gap-2"
            >
              {content?.ctaButtonText ?? cta?.buttonText ?? "Contact Us"}
              <GoArrowRight className="text-2xl mb-0.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Sales Process Section */}
      <section
        ref={salesProcessRef}
        className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 mb-14 md:mb-20"
            initial={{ y: 20, opacity: 0 }}
            animate={salesProcessInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            {salesProcess?.heading ?? "Sales Process"}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-r border-zinc-300">
            {salesProcessSteps.map((step, index) => {
              const isLastInRow4Col = (index + 1) % 4 === 0;
              const isLastInRow2Col = (index + 1) % 2 === 0;
              return (
                <motion.div
                  key={step.title ?? index}
                  className={`flex flex-col items-center text-center p-6 md:p-10 ${
                    !isLastInRow2Col ? "md:border-r border-zinc-300" : ""
                  } ${!isLastInRow4Col ? "lg:border-r border-zinc-300" : ""}`}
                  initial={{ y: 30, opacity: 0 }}
                  animate={salesProcessInView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex justify-center mb-5 md:mb-6">
                    <SalesProcessIcon
                      name={step.icon}
                      stepTitle={step.title}
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-zinc-800 mb-4">
                    {step.title}
                  </h3>
                  <RichTextRenderer
                    content={step.description}
                    paragraphClassName="text-[1.0625rem] md:text-[1.25rem] leading-relaxed text-zinc-700 sentient-light text-center"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section
        ref={promiseRef}
        className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          {/* Centered Heading */}
          <motion.h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 mb-12 md:mb-16"
            initial={{ y: 20, opacity: 0 }}
            animate={promiseInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            {promise?.heading ?? "Our Promise"}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Text Content */}
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              animate={promiseInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {promise?.content && (typeof promise.content === 'string' ? promise.content.trim().length > 0 : (promise.content as any).length > 0) ? (
                <RichTextRenderer
                  content={(getRichField(promise, "content") || promise.content)}
                  paragraphClassName="text-[1.0625rem] md:text-[1.25rem] leading-relaxed text-zinc-700 sentient-light text-left mb-4 last:mb-0"
                />
              ) : (
                <p className="text-[1.0625rem] md:text-[1.25rem] leading-relaxed text-zinc-700 sentient-light text-left">
                  At PRA Developments we are proud to provide a unique selection of premium-quality properties to our buyers in desirable locations. Our properties are located in the prime neighbourhoods of the country and offer luxury living with stunning views. We carefully choose our locations so that you find convenience and are part of incredible communities. We make sure that we use only the best materials when it comes to developing your property. We work with a network of trusted construction companies who are guaranteed to produce premium quality homes and townhouses. From the foundations to the roofing and everything in between, PRA Developments are constructed from the best building materials available. Combining top quality construction with skilled tradespeople means your investment will look and feel great and stand the test of time.
                </p>
              )}
            </motion.div>

            {/* Right Column - Image (taller) */}
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              animate={promiseInView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="relative h-[400px] md:h-[500px] lg:h-[550px] overflow-hidden rounded-lg shadow-lg"
            >
              <Image
                src={promiseImageUrl}
                alt={promise?.imageAlt ?? "PRA Developments townhouse"}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <Testimonials />
      <NewsLetter />
    </div>
  );
}

