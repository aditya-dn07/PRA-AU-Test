"use client";
import AccessibleField from "@/components/AccessibleField";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Newsletter() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const submissionInFlight = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const newsletterRef = useRef(null);
  const newsletterInView = useInView(newsletterRef, {
    once: true,
    margin: "-100px",
  });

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
          formType: "newsletter",
          email: email,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        throw new Error("Invalid response from server");
      }

      if (!response.ok) {
        throw new Error(data?.error || "Could not submit your newsletter request");
      }

      // Reset form
      setEmail("");

      // Redirect to thank you page
      router.push("/thank-you");
    } catch (error) {
      console.error("Error submitting newsletter signup request:", error);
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
    <section ref={newsletterRef} className="py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#b8a8a8" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Side - Text */}
          <motion.div 
            className="text-center"
            initial={{ x: -100, opacity: 0 }}
            animate={newsletterInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-800 urw-bold">
              Request Newsletter Updates
            </h2>
          </motion.div>
          
          {/* Right Side - Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full lg:w-auto">
            {/* Status Messages */}
            {submitStatus.type && (
              <div
                className={`p-3 rounded-lg text-sm ${
                  submitStatus.type === "success"
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                <p className="font-medium" role="alert" aria-live="polite">{submitStatus.message}</p>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              <AccessibleField label="Enter your email address"><input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                disabled={isSubmitting}
                className="flex-1 px-4 py-3 rounded-full border-1 focus:outline-none focus:ring-2 focus:ring-black/50 text-gray-900 placeholder-gray-800 min-h-11 min-w-0 disabled:opacity-50 disabled:cursor-not-allowed"
              /></AccessibleField>
              <button
                type="submit"
                disabled={isSubmitting}
                className="pra-form-submit pra-form-submit-newsletter urw-bold whitespace-nowrap"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4"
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
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
