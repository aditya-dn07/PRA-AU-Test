"use client";
import AccessibleField from "@/components/AccessibleField";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";
import { enquiryPhonePattern } from "@/lib/forms/phone";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { InvestorsOpportunitiesSection } from "@/lib/investors-page";

const RESIDENCE_TYPES = [
  "1 Bedroom",
  "2 Bedroom",
  "3 Bedroom",
  "4 Bedroom",
  "Dual Key",
];
const BUYER_TYPES = [
  "First Home Buyer",
  "Investor",
  "Owner Occupier",
  "Others",
];
const LOCATION_OPTIONS = [
  "Perth & surrounding growth areas",
  "Belmont",
  "Perth CBD",
  "Eastern suburbs",
  "Northern suburbs",
  "Southern suburbs",
];
const BEDROOM_OPTIONS = ["Any", "1", "2", "3", "4", "5+"];
const PRICE_OPTIONS = [
  "Any",
  "Under $500k",
  "$500k – $750k",
  "$750k – $1M",
  "$1M+",
];

const DEFAULT_SECTION: InvestorsOpportunitiesSection = {
  sectionHeading: "Investment Opportunities & Property Search",
  sectionDescription:
    "Explore current and upcoming investment properties developed by PRA Developments.",
  searchHeading: "Search Investment Properties",
  locationLabel: "Location (Perth & surrounding growth areas)",
  bedroomsLabel: "Number of bedrooms",
  priceRangeLabel: "Price range",
  featuredHeading: "Featured Investment Properties",
  featuredIntro: "Each investment opportunity includes:",
  featuredItems: [
    "Project location",
    "Available units",
    "Thoughtfully designed layouts",
    "Price or price by negotiation",
  ],
  featuredClosing:
    "All properties are developed with modern buyers and tenants in mind.",
  formTitle: "Don't Miss Out on the Perfect Property",
};

interface InvestmentOpportunitiesSectionProps {
  data: InvestorsOpportunitiesSection | null | undefined;
}

export default function InvestmentOpportunitiesSection({
  data,
}: InvestmentOpportunitiesSectionProps) {
  const router = useRouter();
  const section = data ?? DEFAULT_SECTION;

  const [location, setLocation] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [priceRange, setPriceRange] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
    residenceType: RESIDENCE_TYPES[0],
    buyerType: BUYER_TYPES[0],
  });
  const submissionInFlight = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submissionInFlight.current) return;
    submissionInFlight.current = true;
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          formSource: "investment-enquiry",
          ...formData,
        }),
      });

      const resData = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(resData?.error || "Failed to send");
      }

      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: "",
        residenceType: RESIDENCE_TYPES[0],
        buyerType: BUYER_TYPES[0],
      });
      router.push("/thank-you");
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message:
          err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
      setTimeout(() => setSubmitStatus({ type: null, message: "" }), 5000);
    } finally {
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  };

  const featuredItems = section.featuredItems?.length
    ? section.featuredItems
    : DEFAULT_SECTION.featuredItems ?? [];

  return (
    <section className="bg-zinc-50 py-16 md:py-24 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section heading + description */}
        <h2 className="text-2xl md:text-4xl font-bold text-zinc-800 urw-bold mb-4">
          {section.sectionHeading}
        </h2>
        {<RichContent value={getRichField(section, "sectionDescription")} fallback={section.sectionDescription && (
          <p className="text-zinc-600 sentient-light text-base md:text-lg mb-10 max-w-3xl">
            {section.sectionDescription}
          </p>
        )} />}

        {/* Search filters */}
        <div className="mb-12">
          <h3 className="text-lg md:text-xl font-semibold text-zinc-800 urw-bold mb-4">
            {section.searchHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-600 mb-1.5 urw-bold">
                {section.locationLabel}
              </label>
              <AccessibleField label="Select unit"><select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 border border-zinc-300 rounded-md bg-white text-zinc-800 focus:border-[#ffcb05] focus:ring-1 focus:ring-[#ffcb05] outline-none sentient-light"
              >
                <option value="">Select location</option>
                {LOCATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select></AccessibleField>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-600 mb-1.5 urw-bold">
                {section.bedroomsLabel}
              </label>
              <AccessibleField label="Select unit"><select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full px-3 py-2.5 border border-zinc-300 rounded-md bg-white text-zinc-800 focus:border-[#ffcb05] focus:ring-1 focus:ring-[#ffcb05] outline-none sentient-light"
              >
                <option value="">Select</option>
                {BEDROOM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select></AccessibleField>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-600 mb-1.5 urw-bold">
                {section.priceRangeLabel}
              </label>
              <AccessibleField label="Select unit"><select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-3 py-2.5 border border-zinc-300 rounded-md bg-white text-zinc-800 focus:border-[#ffcb05] focus:ring-1 focus:ring-[#ffcb05] outline-none sentient-light"
              >
                <option value="">Select</option>
                {PRICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select></AccessibleField>
            </div>
          </div>
        </div>

        {/* Featured Investment Properties */}
        <div className="mb-12">
          <h3 className="text-lg md:text-xl font-semibold text-zinc-800 urw-bold mb-3">
            {section.featuredHeading}
          </h3>
          {section.featuredIntro && (
            <p className="text-zinc-700 sentient-light text-base mb-3">
              {section.featuredIntro}
            </p>
          )}
          <ul className="list-disc list-inside space-y-1.5 text-zinc-700 sentient-light text-base mb-3">
            {featuredItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          {<RichContent value={getRichField(section, "featuredClosing")} fallback={section.featuredClosing && (
            <p className="text-zinc-700 sentient-light text-base">
              {section.featuredClosing}
            </p>
          )} />}
        </div>

        {/* Inquiry form – white card, matching image */}
        <div className="bg-white py-8 px-6 md:px-12 shadow-sm rounded-lg">
          <h2 className="text-xl md:text-2xl font-bold text-zinc-800 urw-bold mb-8">
            {section.formTitle}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6 sentient-light">
            {submitStatus.type && (
              <div
                className={`p-4 rounded-lg ${
                  submitStatus.type === "success"
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                <p className="text-sm font-medium" role="alert" aria-live="polite">{submitStatus.message}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <AccessibleField label="First Name"><input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="First Name*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-zinc-300 focus:border-zinc-600 focus:outline-none bg-transparent placeholder-zinc-500"
                /></AccessibleField>
              </div>
              <div>
                <AccessibleField label="Last Name"><input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Last Name*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-zinc-300 focus:border-zinc-600 focus:outline-none bg-transparent placeholder-zinc-500"
                /></AccessibleField>
              </div>
            </div>

            <div>
              <AccessibleField label="Phone"><input
                type="tel"
                pattern={enquiryPhonePattern}
                title="Enter a valid phone number"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Phone*"
                required
                className="w-full px-0 py-2 border-0 border-b border-zinc-300 focus:border-zinc-600 focus:outline-none bg-transparent placeholder-zinc-500"
              /></AccessibleField>
            </div>

            <div>
              <AccessibleField label="Email"><input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email*"
                required
                className="w-full px-0 py-2 border-0 border-b border-zinc-300 focus:border-zinc-600 focus:outline-none bg-transparent placeholder-zinc-500"
              /></AccessibleField>
            </div>

            <div>
              <AccessibleField label="Message"><textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Message"
                rows={4}
                className="w-full px-0 py-2 border-0 border-b border-zinc-300 focus:border-zinc-600 focus:outline-none bg-transparent placeholder-zinc-500 resize-y"
              /></AccessibleField>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-3 urw-bold">
                Type of residence you are interested in
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {RESIDENCE_TYPES.map((type) => (
                  <label key={type} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="residenceType"
                      value={type}
                      checked={formData.residenceType === type}
                      onChange={handleRadioChange}
                      className="text-[#ffcb05] focus:ring-[#ffcb05]"
                      style={{ accentColor: "#171717" }}
                    />
                    <span className="text-sm text-zinc-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-3 urw-bold">
                Are you a?
              </label>
              <div className="grid grid-cols-2 gap-3">
                {BUYER_TYPES.map((type) => (
                  <label key={type} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="buyerType"
                      value={type}
                      checked={formData.buyerType === type}
                      onChange={handleRadioChange}
                      className="text-[#ffcb05] focus:ring-[#ffcb05]"
                      style={{ accentColor: "#171717" }}
                    />
                    <span className="text-sm text-zinc-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-sm text-red-500">Field with * required</p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#ffcb05] text-black hover:bg-[#e6b800] font-semibold py-3 px-6 rounded-full transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                {!isSubmitting && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
