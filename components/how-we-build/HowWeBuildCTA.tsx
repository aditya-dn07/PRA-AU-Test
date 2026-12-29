"use client";
import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Link from "next/link";
import { HiMail, HiPhone } from "react-icons/hi";
import type { HowWeBuildCTASection } from "@/lib/how-we-build-page";

interface HowWeBuildCTAProps {
  data: HowWeBuildCTASection | null | undefined;
}

const DEFAULT_HEADING = "Ready to make the shift?";
const DEFAULT_SUBTITLE =
  "Contact us and begin your journey towards owning your dream house today!";
const DEFAULT_EMAIL = "paiman@pradevelopments.com.au";
const DEFAULT_PHONE = AU_GENERAL_ENQUIRY_PHONE;

export default function HowWeBuildCTA({ data }: HowWeBuildCTAProps) {
  const heading = data?.heading ?? DEFAULT_HEADING;
  const subtitle = data?.subtitle ?? DEFAULT_SUBTITLE;
  const email = data?.email ?? DEFAULT_EMAIL;
  const phone = publishedAustralianPhone(data?.phone ?? DEFAULT_PHONE) || AU_GENERAL_ENQUIRY_PHONE;
  const mailto = email ? `mailto:${email}` : "#";
  const tel = australianTelHref(phone);

  return (
    <section
      className="relative py-16 md:py-20 px-4 lg:px-8 overflow-hidden"
      style={{ backgroundColor: "#FBF8EE" }}
      aria-labelledby="how-we-build-cta-heading"
    >
      {/* Blueprint-style overlay: subtle technical lines on left and right */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        aria-hidden
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px),
            linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className="absolute left-0 top-0 bottom-0 w-[20%] max-w-[200px] pointer-events-none opacity-[0.04]"
        aria-hidden
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.2) 2px,
            rgba(0,0,0,0.2) 3px
          )`,
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-[20%] max-w-[200px] pointer-events-none opacity-[0.04]"
        aria-hidden
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.2) 2px,
            rgba(0,0,0,0.2) 3px
          )`,
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <h2
          id="how-we-build-cta-heading"
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 mb-4 urw-bold"
        >
          {heading}
        </h2>
        <p className="text-lg md:text-xl text-zinc-700 sentient-light mb-10 md:mb-12 max-w-2xl mx-auto">
          {<RichContent value={getRichField(data, "subtitle")} fallback={subtitle} />}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10">
          <Link
            href={mailto}
            className="flex items-center gap-3 text-zinc-800 hover:text-zinc-900 transition-colors group"
            aria-label={`Email us at ${email}`}
          >
            <span
              className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0 transition-transform group-hover:scale-105"
              style={{ backgroundColor: "#FFCB05" }}
            >
              <HiMail className="w-6 h-6 text-zinc-900" />
            </span>
            <span className="text-base md:text-lg font-medium sentient-light text-left">
              {email}
            </span>
          </Link>

          <Link
            href={tel}
            className="flex items-center gap-3 text-zinc-800 hover:text-zinc-900 transition-colors group"
            aria-label={`Call us at ${phone}`}
          >
            <span
              className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0 transition-transform group-hover:scale-105"
              style={{ backgroundColor: "#FFCB05" }}
            >
              <HiPhone className="w-6 h-6 text-zinc-900" />
            </span>
            <span className="text-base md:text-lg font-medium sentient-light text-left">
              {phone}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
