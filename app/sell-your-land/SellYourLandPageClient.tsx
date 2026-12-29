"use client";

import { enquiryPhonePattern } from "@/lib/forms/phone";
import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import AccessibleField from "@/components/AccessibleField";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Testimonials from "@/components/Testimonials";
import NewsLetter from "@/components/NewsLetter";
import {
  type SellYourLandBannerSection,
  type SellYourLandHowItWorksSection,
  type SellYourLandMainContentSection,
  type SellYourLandContactFormSection,
  type SellYourLandPageData,
} from "@/lib/sell-your-land-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { PageSEOSettings } from "@/lib/page-seo";
import type { TestimonialsSectionData } from "@/lib/testimonials-section";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import RichTextRenderer from "@/components/RichTextRenderer";

export default function SellYourLandPageClient({ data, seoSettings, testimonials }: {
  data: SellYourLandPageData | null;
  seoSettings: PageSEOSettings | null;
  testimonials: TestimonialsSectionData | null;
}) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const howItWorksRef = useRef<HTMLElement | null>(null);
  const contactFormRef = useRef<HTMLElement | null>(null);
  const sectionInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const howItWorksInView = useInView(howItWorksRef, {
    once: true,
    margin: "-100px",
  });
  const contactFormInView = useInView(contactFormRef, {
    once: true,
    margin: "-100px",
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const submissionInFlight = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const banner: SellYourLandBannerSection | null | undefined =
    data?.bannerSection;
  const bannerTitle = banner?.title || "Sell Your Land";
  const breadcrumbLabel = banner?.breadcrumbLabel || "Sell Your Land";
  const bannerBackground =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/sellyourland/banner-bg.webp";

  const mainContent: SellYourLandMainContentSection | null | undefined =
    data?.mainContentSection;
  const mainHeading = mainContent?.heading || "Sell Your Land to Us";
  const mainDescription =
    mainContent?.description ||
    "Are you looking to sell your land? Look no further! At PRA Developments we are actively seeking land for sale and would love to discuss opportunities with you. Reach out to us and start the conversation today.";
  const email = mainContent?.email || "paiman@pradevelopments.com.au";
  const phone = publishedAustralianPhone(mainContent?.phone || AU_GENERAL_ENQUIRY_PHONE) || AU_GENERAL_ENQUIRY_PHONE;
  const mainImageSrc =
    (mainContent?.image && getSanityImageUrl(mainContent.image)) ||
    "/sellyourland/section1.webp";

  const howItWorks: SellYourLandHowItWorksSection | null | undefined =
    data?.howItWorksSection;
  const howItWorksTitle = howItWorks?.sectionTitle || "How It Works";

  const fallbackSteps = [
    {
      icon: "/sellyourland/svg1.svg",
      title: "Submit Your Information",
      description:
        "Share the basic details about your land, such as location and size.",
    },
    {
      icon: "/sellyourland/svg2.svg",
      title: "Evaluation",
      description:
        "We will assess your land based on market trends and other factors.",
    },
    {
      icon: "/sellyourland/svg3.svg",
      title: "Receive Our Offer",
      description:
        "We will present you with a fair, no-obligation offer for your land.",
    },
    {
      icon: "/sellyourland/svg4.svg",
      title: "Closing",
      description:
        "If you accept our offer, we will handle the paperwork for a smooth closing process.",
    },
  ];

  const steps =
    howItWorks?.steps && howItWorks.steps.length
      ? howItWorks.steps.map((step, index) => {
          const fallback = fallbackSteps[index] || fallbackSteps[0];
          const iconSrc =
            (step.icon && getSanityImageUrl(step.icon)) ||
            (fallback as any).icon;

          return {
            icon: iconSrc,
            title: step.title || fallback.title,
            description: step.description || fallback.description,
          };
        })
      : fallbackSteps;

  const contactForm: SellYourLandContactFormSection | null | undefined =
    data?.contactFormSection;
  const contactFormTitle =
    contactForm?.formTitle || "Why Wait? Contact Us Today!";
  const contactFormImageSrc =
    (contactForm?.image && getSanityImageUrl(contactForm.image)) ||
    "/sellyourland/section2.webp";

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
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {bannerTitle}
          </h1>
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
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Main Content Section */}
      <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={
                sectionInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              {/* Main Heading */}
              <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
                {mainHeading}
              </h2>

              {/* Description */}
              <RichTextRenderer
                content={mainDescription}
                paragraphClassName="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light"
              />

              {/* Contact Information */}
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#ffcb05] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <a
                    href={`mailto:${email}`}
                    className="text-lg md:text-xl text-zinc-700 hover:text-black transition-colors urw-bold"
                  >
                    {email}
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#ffcb05] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <a
                    href={australianTelHref(phone)}
                    className="text-lg md:text-xl text-zinc-700 hover:text-black transition-colors urw-bold"
                  >
                    {phone}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Image (no horizontal slide-in to avoid extra scroll) */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={
                sectionInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative h-[300px] md:h-[450px] overflow-hidden rounded-lg shadow-lg"
            >
              <Image
                src={mainImageSrc}
                alt="Modern residential development by PRA Developments"
                fill
                className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        ref={howItWorksRef}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f9fbfd]"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={
              howItWorksInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
              {howItWorksTitle}
            </h2>
          </motion.div>

          {/* Steps Grid */}
          <div className="relative">
            {/* Static wavy dotted connector line behind icons (desktop / tablet only) */}
            <div className="pointer-events-none absolute inset-x-0 top-2 md:top-4 lg:top-6 flex justify-center">
              <svg
                className="hidden md:block w-full max-w-6xl h-24"
                viewBox="0 0 1000 200"
                preserveAspectRatio="none"
              >
                <path
                  d="M 60 110 C 260 40, 360 40, 560 110 S 760 180, 940 110"
                  stroke="#d4d4d8"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="6 10"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 relative z-10">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={
                    howItWorksInView
                      ? { y: 0, opacity: 1 }
                      : { y: 50, opacity: 0 }
                  }
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    delay: 0.1 * (index + 1),
                  }}
                  className="text-center"
                >
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-[#ffcb05] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Image
                        src={step.icon}
                        alt={step.title}
                        width={48}
                        height={48}
                        className="w-12 h-12 filter brightness-0 invert"
                      />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-700 urw-bold mb-3">
                    {step.title}
                  </h3>
                  <RichTextRenderer
                    content={step.description}
                    paragraphClassName="text-lg md:text-xl text-zinc-600 sentient-light"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section
        ref={contactFormRef}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f5f5f5] overflow-x-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Image */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={
                contactFormInView
                  ? { x: 0, opacity: 1 }
                  : { x: -100, opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative h-[300px] md:h-[500px] overflow-hidden"
            >
              <Image
                src={contactFormImageSrc}
                alt="Modern residential development by PRA Developments"
                fill
                className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
              />
            </motion.div>

            {/* Right Side - Contact Form (no animation) */}
            <div className="pra-form-panel pra-form-panel-land">
              {/* Form Title */}
              <h2 className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold leading-tight mb-8">
                {contactFormTitle}
              </h2>

              {/* Contact Form */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (submissionInFlight.current) return;
                  submissionInFlight.current = true;
                  setIsSubmitting(true);
                  setSubmitStatus({ type: null, message: "" });

                  try {
                    const response = await fetch("/api/send-email", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        formType: "sell-your-land",
                        ...formData,
                      }),
                    });

                    let data;
                    try {
                      data = await response.json();
                    } catch (jsonError) {
                      throw new Error("Invalid response from server");
                    }

                    if (!response.ok) {
                      throw new Error(data?.error || "Failed to send email");
                    }

                    // Reset form
                    setFormData({
                      name: "",
                      phone: "",
                      email: "",
                      message: "",
                    });

                    // Redirect to thank you page
                    router.push("/thank-you");
                  } catch (error) {
                    console.error("Error submitting form:", error);
                    setSubmitStatus({
                      type: "error",
                      message:
                        error instanceof Error
                          ? error.message
                          : "Something went wrong. Please try again later.",
                    });

                    // Clear error message after 5 seconds
                    setTimeout(() => {
                      setSubmitStatus({ type: null, message: "" });
                    }, 5000);
                  } finally {
                    submissionInFlight.current = false;
                    setIsSubmitting(false);
                  }
                }}
                className="space-y-6"
              >
                {/* Status Messages */}
                {submitStatus.type && (
                  <div
                    className={`p-4 rounded-lg ${
                      submitStatus.type === "success"
                        ? "bg-green-50 text-green-800 border border-green-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    <p className="text-sm font-medium" role="alert" aria-live="polite">
                      {submitStatus.message}
                    </p>
                  </div>
                )}

                {/* Name Field */}
                <div>
                  <AccessibleField label="Name"><input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Name*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>

                {/* Phone Field */}
                <div>
                  <AccessibleField label="Phone"><input
                    type="tel"
                    pattern={enquiryPhonePattern}
                    title="Enter a valid phone number"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Phone*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>

                {/* Email Field */}
                <div>
                  <AccessibleField label="Email"><input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Email*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>

                {/* Message Field */}
                <div>
                  <AccessibleField label="Message"><textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Message"
                    rows={3}
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  ></textarea></AccessibleField>
                </div>

                {/* Required Fields Note and Submit Button */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-red-500">Field with * required</p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="pra-form-submit pra-form-submit-land urw-bold group"
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                    {!isSubmitting && (
                      <svg
                        className="ml-2 w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    )}
                    {isSubmitting && (
                      <svg
                        className="animate-spin ml-2 h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Testimonials initialData={testimonials} />
      <NewsLetter />
    </>
  );
}
