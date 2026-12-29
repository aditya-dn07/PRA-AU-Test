"use client";
import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { HiMail, HiPhone } from "react-icons/hi";
import {
  getHomeContactSection,
  HomeContactSectionData,
} from "@/lib/home-contact-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

interface HomeContactSectionProps {
  initialData?: HomeContactSectionData | null;
}

export default function HomeContactSection({
  initialData,
}: HomeContactSectionProps = {}) {
  const [contactData, setContactData] =
    useState<HomeContactSectionData | null>(initialData ?? null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    if (initialData !== undefined) return;
    getHomeContactSection().then(setContactData).catch(console.error);
  }, [initialData]);

  // Fallback content
  const heading = contactData?.heading || "CONTACT US";
  const content =
    contactData?.content ||
    "Contact us today to book a visit and take the first step towards discovering your perfect house.";
  const email = contactData?.email || "paiman@pradevelopments.com.au";
  const phone = publishedAustralianPhone(contactData?.phone || AU_GENERAL_ENQUIRY_PHONE) || AU_GENERAL_ENQUIRY_PHONE;
  const contactImage =
    getSanityImageUrl(contactData?.image) ||
    "/homepage/contactus/elizabeth-quay-bridge.webp";

  return (
    <section
      ref={ref}
      className="relative py-0 border-y-4 border-[#ffcb05] overflow-hidden"
    >
      <div className="flex flex-col md:flex-row h-auto md:min-h-[600px] lg:min-h-[700px]">
        {/* Contact Info - FIRST on mobile, right column on desktop */}
        <div className="order-1 md:order-2 w-full md:w-1/2 bg-zinc-800 flex items-center justify-center md:items-center md:justify-start p-8 md:p-12 lg:p-16">
          <motion.div
            className="w-full max-w-2xl text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Heading */}
            <div className="mb-8 md:mb-12 flex flex-col items-start">
              <h2 className="text-base md:text-lg tracking-[0.2em] uppercase text-white urw-bold mb-2">
                {heading}
              </h2>
              <div className="h-1 w-20 bg-[#ffcb05]" />
            </div>

            {/* Main Call-to-Action Text */}
            <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white urw-bold mb-12 md:mb-16 leading-tight text-left">
              {<RichContent value={getRichField(contactData, "content")} fallback={content} />}
            </p>

            {/* Contact Information - left aligned */}
            <div className="space-y-6 flex flex-col items-start">
              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#ffcb05] transition-colors">
                  <HiMail className="w-7 h-7 text-black group-hover:text-black transition-colors" />
                </div>
                <span className="text-white text-xl md:text-2xl font-bold sentient-light">
                  {email}
                </span>
              </a>

              {/* Phone */}
              <a
                href={australianTelHref(phone)}
                className="flex items-center gap-4 group"
              >
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#ffcb05] transition-colors">
                  <HiPhone className="w-7 h-7 text-black group-hover:text-black transition-colors" />
                </div>
                <span className="text-white text-xl md:text-2xl font-bold sentient-light">
                  {phone}
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Image - SECOND on mobile, left column on desktop */}
        <div className="order-2 md:order-1 relative w-full md:w-1/2 h-64 md:h-full min-h-[320px] md:min-h-[600px] lg:min-h-[700px]">
          <Image
            src={contactImage}
            alt={contactData?.image?.alt || "Elizabeth Quay pedestrian bridge in Perth"}
            fill
            className="object-cover"
            priority
            sizes="(min-width: 910px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
