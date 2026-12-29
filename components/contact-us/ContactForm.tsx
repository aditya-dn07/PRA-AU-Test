"use client";

import { enquiryPhonePattern } from "@/lib/forms/phone";
import AccessibleField from "@/components/AccessibleField";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface ContactFormProps {
  formTitle?: string;
  onSuccess?: () => void | Promise<void>;
}

export default function ContactForm({ formTitle = "We Love to Hear from You", onSuccess }: ContactFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submissionInFlight = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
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
          formType: "contact-us",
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
      await onSuccess?.();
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
  };

  return (
    <div className="pra-form-panel rounded-lg">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-zinc-700 urw-bold">
        {formTitle}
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

        {/* Name Field */}
        <div>
          <AccessibleField label="Name"><input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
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
            onChange={handleInputChange}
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
            onChange={handleInputChange}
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
            onChange={handleInputChange}
            placeholder="Message"
            rows={4}
            className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent resize-none placeholder-gray-500"
          /></AccessibleField>
        </div>

        {/* Required Fields Note and Submit Button */}
        <div className="flex flex-wrap items-center justify-between gap-y-3 pt-4">
          <p className="text-sm text-red-500">Field with * required</p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="pra-form-submit urw-bold group"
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
  );
}

