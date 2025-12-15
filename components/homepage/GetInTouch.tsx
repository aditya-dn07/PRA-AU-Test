"use client";

import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getGetInTouchSection,
  GetInTouchSectionData,
} from "@/lib/get-in-touch-section";

interface GetInTouchProps {
  heading?: string;
  description?: string | any[] | null;
}

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  residenceType: string;
  buyerType: string;
  message: string;
}

const GetInTouch: React.FC<GetInTouchProps> = ({ heading, description }) => {
  const router = useRouter();
  const [getInTouchSection, setGetInTouchSection] =
    useState<GetInTouchSectionData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  // Default residence and buyer types
  const defaultResidenceTypes = [
    "1 Bedroom",
    "2 Bedroom",
    "3 Bedroom",
    "4 Bedroom",
    "Dual Key",
  ];
  const defaultBuyerTypes = [
    "First Home Buyer",
    "Investor",
    "Owner Occupier",
    "Others",
  ];

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    residenceType: defaultResidenceTypes[0],
    buyerType: defaultBuyerTypes[0],
    message: "",
  });

  // Get residence types from Sanity or use defaults
  const residenceTypes =
    getInTouchSection?.formFields?.residenceTypes &&
    getInTouchSection.formFields.residenceTypes.length > 0
      ? getInTouchSection.formFields.residenceTypes
      : defaultResidenceTypes;

  // Get buyer types from Sanity or use defaults
  const buyerTypes =
    getInTouchSection?.formFields?.buyerTypes &&
    getInTouchSection.formFields.buyerTypes.length > 0
      ? getInTouchSection.formFields.buyerTypes
      : defaultBuyerTypes;

  // Fetch Get In Touch section data from Sanity
  useEffect(() => {
    const fetchGetInTouchSection = async () => {
      try {
        const data = await getGetInTouchSection();
        setGetInTouchSection(data);
        // Update formData defaults when data is loaded
        if (
          data?.formFields?.residenceTypes &&
          data.formFields.residenceTypes.length > 0
        ) {
          setFormData((prev) => ({
            ...prev,
            residenceType: data.formFields!.residenceTypes![0],
          }));
        }
        if (
          data?.formFields?.buyerTypes &&
          data.formFields.buyerTypes.length > 0
        ) {
          setFormData((prev) => ({
            ...prev,
            buyerType: data.formFields!.buyerTypes![0],
          }));
        }
      } catch (error) {
        console.error("Failed to fetch Get In Touch section:", error);
      }
    };
    fetchGetInTouchSection();
  }, []);

  const rightSectionRef = useRef(null);
  const isRightSectionInView = useInView(rightSectionRef, {
    once: true,
    margin: "-100px",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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
          formType: "contact",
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

      // Reset form (not strictly necessary as we redirect, but keeps state clean)
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        residenceType: residenceTypes[0],
        buyerType: buyerTypes[0],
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
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 md:px-8 bg-gray-100 overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-4 sm:gap-6 lg:gap-8 w-full">
          {/* Left Column - Contact Form */}
          <div className="bg-white py-8 px-6 md:px-16 shadow-sm order-2 lg:order-1">
            <h2 className="text-xl md:text-2xl font-bold mb-8 text-zinc-700 urw-bold">
              {getInTouchSection?.formTitle ||
                "Don't Miss Out on the Perfect Property"}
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
                  <p className="text-sm font-medium">{submitStatus.message}</p>
                </div>
              )}

              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First Name*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last Name*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                />
              </div>

              {/* Email Field */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                />
              </div>

              {/* Residence Type Radio Buttons */}
              {getInTouchSection?.formFields?.showResidenceType !== false && (
                <div>
                  <label className="block text-md font-medium text-gray-700 mb-3">
                    Type of residence you are interested in
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {residenceTypes.map((type) => (
                      <label key={type} className="flex items-center">
                        <input
                          type="radio"
                          name="residenceType"
                          value={type}
                          checked={formData.residenceType === type}
                          onChange={handleRadioChange}
                          className="mr-2 text-yellow-500 focus:ring-yellow-500"
                          style={{ accentColor: "black" }}
                        />
                        <span className="text-md text-gray-700">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Buyer Type Radio Buttons */}
              {getInTouchSection?.formFields?.showBuyerType !== false && (
                <div>
                  <label className="block text-md font-medium text-gray-700 mb-3">
                    Are you a?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {buyerTypes.map((type) => (
                      <label key={type} className="flex items-center">
                        <input
                          type="radio"
                          name="buyerType"
                          value={type}
                          checked={formData.buyerType === type}
                          onChange={handleRadioChange}
                          className="mr-2 text-yellow-500 focus:ring-yellow-500"
                          style={{ accentColor: "black" }}
                        />
                        <span className="text-md text-gray-700">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Message Field */}
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Message"
                  rows={1}
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                />
              </div>

              {/* Required Fields Note and Submit Button */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-red-500">Field with * required</p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-yellow-400 text-zinc-800 hover:text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200 flex items-center justify-center urw-bold tracking-[0.1em] uppercase group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? "SENDING..." : "SUBMIT"}</span>
                  {!isSubmitting && (
                    <div className="relative overflow-hidden ml-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-5 h-5 text-zinc-800 group-hover:text-white transition-all duration-300 group-hover:-translate-x-full"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-5 h-5 text-white absolute inset-0 transition-all duration-300 translate-x-full group-hover:translate-x-0"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </div>
                  )}
                  {isSubmitting && (
                    <svg
                      className="animate-spin ml-2 h-5 w-5 text-zinc-800"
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
          <div className="flex flex-col justify-start text-left order-1 lg:order-2 w-full max-w-full overflow-hidden mr-4 sm:mr-6 md:mr-8 lg:mr-10 xl:mr-12">
            <div
              ref={rightSectionRef}
              className="space-y-6 w-full max-w-full overflow-hidden pl-6 pr-4 sm:pl-8 sm:pr-6 md:pl-10 md:pr-8 lg:pl-6 lg:pr-4 xl:pl-8 xl:pr-6"
            >
              {/* GET IN TOUCH Label */}
              <motion.div
                className="mb-6 w-full max-w-full overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0 }}
              >
                <h3 className="text-[10px] sm:text-[11px] md:text-[12px] tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold w-full max-w-full break-words">
                  {getInTouchSection?.smallTitle || "GET IN TOUCH"}
                  <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
                </h3>
              </motion.div>

              {/* Main Heading */}
              <motion.h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 md:mb-8 text-left text-zinc-700 urw-bold break-words overflow-wrap-anywhere w-full max-w-full"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {heading || getInTouchSection?.heading ? (
                  (heading || getInTouchSection?.heading || "")
                    .split("\n")
                    .map((line, index, array) => (
                      <React.Fragment key={index}>
                        {line}
                        {index < array.length - 1 && <br />}
                      </React.Fragment>
                    ))
                ) : (
                  <>
                    Start the Conversation
                    <br />
                    Contact Us for More Information
                  </>
                )}
              </motion.h2>

              {/* Description */}
              <motion.div
                className="text-zinc-700 leading-relaxed text-base sm:text-lg md:text-xl lg:text-[22px] break-words overflow-wrap-anywhere w-full max-w-full text-left"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {Array.isArray(description) && description.length > 0 ? (
                  description.map((block: any, blockIndex: number) => {
                    if (block._type !== "block" || !block.children) {
                      return null;
                    }

                    return (
                      <p
                        key={block._key || blockIndex}
                        className="text-zinc-700 leading-relaxed text-base sm:text-lg md:text-xl lg:text-[22px] break-words overflow-wrap-anywhere w-full max-w-full text-left"
                      >
                        {block.children.map(
                          (child: any, childIndex: number) => {
                            if (child._type !== "span" || !child.text) {
                              return null;
                            }

                            const marks = child.marks || [];
                            const isBold = marks.includes("strong");
                            const isItalic = marks.includes("em");

                            if (isBold || isItalic) {
                              return (
                                <span
                                  key={child._key || childIndex}
                                  className={
                                    isBold ? "font-bold" : isItalic ? "italic" : ""
                                  }
                                >
                                  {child.text}
                                </span>
                              );
                            }

                            return (
                              <span key={child._key || childIndex}>
                                {child.text}
                              </span>
                            );
                          }
                        )}
                      </p>
                    );
                  })
                ) : (
                  <p>
                    {description || getInTouchSection?.description || (
                      <>
                        Get in touch today to explore our premium properties. As
                        leading experts in{" "}
                        <span className="sentient-medium-italic">
                          Property Development Christchurch
                        </span>
                        , we&apos;ll help you find your dream home!
                      </>
                    )}
                  </p>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
