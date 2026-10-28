"use client";
import AccessibleField from "@/components/AccessibleField";

import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import type { WorkWithUsBecomeContractorSection } from "@/lib/work-with-us-page";
import RichTextRenderer from "@/components/RichTextRenderer";

interface ContractorFormData {
  companyName: string;
  trade: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  teamSize: string;
  yearsTrading: string;
  healthSafetyPolicy: string;
  additionalNotes: string;
}

interface BecomeContractorProps {
  data?: WorkWithUsBecomeContractorSection | null;
}

const BecomeContractor: React.FC<BecomeContractorProps> = ({ data }) => {
  const router = useRouter();
  const [formData, setFormData] = useState<ContractorFormData>({
    companyName: "",
    trade: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    teamSize: "",
    yearsTrading: "",
    healthSafetyPolicy: "",
    additionalNotes: "",
  });

  const rightSectionRef = useRef(null);
  const isRightSectionInView = useInView(rightSectionRef, {
    once: true,
    margin: "-100px",
  });

  const heading = data?.title || "Become a Contractor";
  const description =
    data?.description ||
    "At PRA Developments we are continuously looking for dedicated and skilled builders and contractors to help us bring our visions to life. So, if you are a construction professional committed to excellence and quality, we invite you to register your company's interest with us. Please take a moment to complete the form below, and our team will get back to you soon.";
  const buttonText = data?.callToActionButtonText || "CALL NOW";
  const phoneNumber = data?.phoneNumber;

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "become-contractor",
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
        throw new Error(data?.error || "Failed to send application");
      }

      // Reset form
      setFormData({
        companyName: "",
        trade: "",
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        city: "",
        teamSize: "",
        yearsTrading: "",
        healthSafetyPolicy: "",
        additionalNotes: "",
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
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16">
          {/* Left Column - Contractor Form */}
          <div className="bg-white py-8 px-6 md:px-16 shadow-sm order-2 lg:order-1">
            <h2 className="text-xl md:text-2xl font-bold mb-8 text-zinc-700 urw-bold">
              Apply Now
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6 sentient-light">
              {/* Status Messages */}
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

              {/* Company Name and Trade Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <AccessibleField label="Name of Company"><input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Name of Company*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>
                <div>
                  <AccessibleField label="What is your trade?"><input
                    type="text"
                    name="trade"
                    value={formData.trade}
                    onChange={handleInputChange}
                    placeholder="What is your trade?*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>
              </div>

              {/* First Name and Last Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <AccessibleField label="First Name"><input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First Name*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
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
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>
              </div>

              {/* Phone and Email Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <AccessibleField label="Phone"><input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>
                <div>
                  <AccessibleField label="Contact Email"><input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Contact Email*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  /></AccessibleField>
                </div>
              </div>

              {/* City Field */}
              <div>
                <AccessibleField label="What city do you operate in?"><input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="What city do you operate in?*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                /></AccessibleField>
              </div>

              {/* Team Size Field */}
              <div>
                <AccessibleField label="What's your team size and current availability?"><input
                  type="text"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleInputChange}
                  placeholder="What's your team size and current availability?*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                /></AccessibleField>
              </div>

              {/* Years Trading Field */}
              <div>
                <AccessibleField label="How many years has the company been trading?"><input
                  type="text"
                  name="yearsTrading"
                  value={formData.yearsTrading}
                  onChange={handleInputChange}
                  placeholder="How many years has the company been trading?"
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                /></AccessibleField>
              </div>

              {/* Health & Safety Policy Dropdown */}
              <div>
                <AccessibleField label="health Safety Policy"><select
                  name="healthSafetyPolicy"
                  value={formData.healthSafetyPolicy}
                  onChange={handleInputChange}
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent text-gray-500 appearance-none"
                >
                  <option value="">
                    Does your company have a Health & Safety Policy?
                  </option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="in-progress">In Progress</option>
                </select></AccessibleField>
              </div>

              {/* Additional Notes Field */}
              <div>
                <AccessibleField label="Additional Notes"><textarea
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  placeholder="Additional Notes"
                  rows={1}
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500 resize-none"
                /></AccessibleField>
              </div>

              {/* Required Fields Note and Submit Button */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-red-500">Field with * required</p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#ffcb05] text-black hover:text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200 flex items-center justify-center urw-bold tracking-[0.2em] uppercase disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#e6b800]"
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

          {/* Right Column - Call to Action */}
          <div className="flex flex-col justify-start text-center order-1 lg:order-2 w-[90%] lg:w-[35vw] mx-auto lg:mx-0">
            <div ref={rightSectionRef} className="space-y-6">
              {/* BECOME A CONTRACTOR Label */}
              {/* <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0 }}
              >
                <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
                  BECOME A CONTRACTOR
                  <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto"></span>
                </h3>
              </motion.div> */}

              {/* Main Heading */}
              <motion.h2
                className="text-4xl md:text-6xl font-bold mb-8 text-zinc-700 urw-bold md:text-left text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {heading}
              </motion.h2>

              {/* Description */}
              <motion.div
                className="text-zinc-700 leading-relaxed text-lg md:text-[22px] md:text-left text-center sentient-light"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <RichTextRenderer
                  content={description}
                  paragraphClassName="text-zinc-700 leading-relaxed text-lg md:text-[22px] md:text-left text-center sentient-light"
                />
              </motion.div>

              {/* Call Now Button */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                {phoneNumber && (
                  <button
                    onClick={() => window.open(`tel:${phoneNumber}`, "_self")}
                    className="bg-[#ffcb05] text-black hover:text-white font-semibold py-3 px-8 rounded-full transition-colors duration-200 urw-bold tracking-[0.2em] uppercase cursor-pointer hover:bg-[#e6b800]"
                  >
                    {buttonText}
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomeContractor;
