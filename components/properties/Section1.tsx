"use client";
import AccessibleField from "@/components/AccessibleField";
import { useDialog } from "@/lib/use-dialog";

import Link from "next/link";
import PropertyGallery from "@/components/properties/PropertyGallery";
import type { Property } from "@/lib/properties";
import { confirmedSpec, formatPropertyPrice } from "@/lib/property-filters";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { isValidEnquiryPhone } from "@/lib/forms/phone";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
const primaryAction = "inline-flex min-h-11 items-center rounded-full bg-[#ffcb05] px-5 py-2 text-sm text-black urw-bold hover:bg-[#e6b800]";
const secondaryAction = "inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-5 py-2 text-sm urw-bold hover:bg-zinc-100";

export default function Section1({ property }: { property: Property }) {
  const router = useRouter();
  const units = property.units.filter((unit) => unit.name.trim() && (
    (unit.bedroom ?? 0) > 0 || (unit.bathroom ?? 0) > 0 || (unit.carpark ?? 0) > 0 ||
    unit.zeroParkingConfirmed || (unit.floorArea ?? 0) > 0 || (unit.price ?? 0) > 0 ||
    unit.brochureUrl || unit.bookingAvailable
  ));
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedUnit = units[selectedIndex];
  const brochureUrl = selectedUnit?.brochureUrl || property.brochureUrl;
  const sold = property.status === "sold-out";
  const comingSoon = property.status === "coming-soon";
  const bookingAvailable = !sold && (selectedUnit?.bookingAvailable ?? property.bookingAvailable ?? !comingSoon);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [downloadForm, setDownloadForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const downloadInFlight = useRef(false);
  const [downloadSubmitting, setDownloadSubmitting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [isBookVisitModalOpen, setIsBookVisitModalOpen] = useState(false);
  const [bookVisitForm, setBookVisitForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    preference1: "",
    preference2: "",
  });
  const bookVisitInFlight = useRef(false);
  const [bookVisitSubmitting, setBookVisitSubmitting] = useState(false);
  const [bookVisitError, setBookVisitError] = useState<string | null>(null);
  const openDownloadModal = () => {
    setIsDownloadModalOpen(true);
  };

  const closeDownloadModal = () => {
    setIsDownloadModalOpen(false);
    setDownloadForm({ name: "", email: "", phone: "" });
    setDownloadSuccess(false);
    setDownloadError(null);
  };

  const handleDownloadFormChange = (field: string, value: string) => {
    setDownloadForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  };

  const isDownloadFormValid = () => {
    return (
      downloadForm.name.trim() !== "" &&
      isValidEmail(downloadForm.email) &&
      isValidEnquiryPhone(downloadForm.phone)
    );
  };

  const handleDownload = async () => {
    if (downloadInFlight.current) return;
    // Clear previous errors
    setDownloadError(null);

    if (!isDownloadFormValid()) {
      return;
    }

    downloadInFlight.current = true;
    setDownloadSubmitting(true);
    try {
      // Always send email first
      const emailResponse = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "download-brochure",
          name: downloadForm.name,
          email: downloadForm.email,
          phone: downloadForm.phone,
          propertyTitle: property.title,
          unitName: selectedUnit?.name,
        }),
      });

      if (!emailResponse.ok) {
        setDownloadError("Failed to submit your request. Please try again.");
        return;
      }

      // Try to download PDF if available
      if (brochureUrl) {
        try {
          const response = await fetch(brochureUrl);
          if (!response.ok) {
            throw new Error("Brochure download failed");
          }
          const blob = await response.blob();
          if (await blob.slice(0, 5).text() !== "%PDF-") {
            throw new Error("Brochure response is not a PDF");
          }
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${property.title}-brochure.pdf`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);

          // Show success message briefly, then close modal
          setDownloadSuccess(true);

          // Close modal after a brief delay to show success
          await new Promise((resolve) => setTimeout(resolve, 500));
          closeDownloadModal();
          router.push("/thank-you");
        } catch (downloadError) {
          console.error("Error downloading brochure:", downloadError);
          // Email was sent successfully, but PDF download failed
          setDownloadError("Brochure is not available for this property.");
        }
      } else {
        // Email was sent successfully, but no PDF available
        setDownloadError("Brochure is not available for this property.");
      }
    } catch (error) {
      console.error("Error in handleDownload:", error);
      setDownloadError("Failed to process your request. Please try again.");
    } finally {
      downloadInFlight.current = false;
      setDownloadSubmitting(false);
    }
  };

  const openBookVisitModal = () => {
    setIsBookVisitModalOpen(true);
  };

  const closeBookVisitModal = () => {
    setIsBookVisitModalOpen(false);
    setBookVisitForm({
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      preference1: "",
      preference2: "",
    });
  };

  const handleBookVisitFormChange = (field: string, value: string) => {
    setBookVisitForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const isBookVisitFormValid = () => {
    return (
      bookVisitForm.name.trim() !== "" &&
      isValidEnquiryPhone(bookVisitForm.phone) &&
      isValidEmail(bookVisitForm.email) &&
      bookVisitForm.date.trim() !== "" &&
      bookVisitForm.time.trim() !== ""
    );
  };

  const handleBookVisit = async () => {
    if (!isBookVisitFormValid() || bookVisitInFlight.current) {
      return;
    }

    bookVisitInFlight.current = true;
    setBookVisitError(null);
    setBookVisitSubmitting(true);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "book-visit",
          name: bookVisitForm.name,
          email: bookVisitForm.email,
          phone: bookVisitForm.phone,
          date: bookVisitForm.date,
          time: bookVisitForm.time,
          preference1: bookVisitForm.preference1 || undefined,
          preference2: bookVisitForm.preference2 || undefined,
          propertyTitle: property.title,
          unitName: selectedUnit?.name,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "Failed to submit your request.");
      }

      closeBookVisitModal();
      router.push("/thank-you");
    } catch (error) {
      console.error("Error submitting book visit form:", error);
      setBookVisitError("Failed to submit your request. Please try again.");
    } finally {
      bookVisitInFlight.current = false;
      setBookVisitSubmitting(false);
    }
  };

  const brochureDialog = useDialog(isDownloadModalOpen, closeDownloadModal);
  const bookingDialog = useDialog(isBookVisitModalOpen, closeBookVisitModal);

  // Generate time options from 8 AM to 5 PM
  const generateTimeOptions = () => {
    const times = [];
    for (let hour = 8; hour <= 17; hour++) {
      const timeString = `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`;
      times.push(timeString);
    }
    return times;
  };

  const price = selectedUnit?.price;
  const carpark = selectedUnit?.carpark;
  const facts = [
    ["Bedroom", selectedUnit ? (selectedUnit.bedroom || undefined) : confirmedSpec(property.specs.beds)],
    ["Bathroom", selectedUnit ? (selectedUnit.bathroom || undefined) : confirmedSpec(property.specs.baths)],
    ["Carpark", selectedUnit ? ((carpark || selectedUnit.zeroParkingConfirmed) ? carpark : undefined) : confirmedSpec(property.specs.carparks)],
    ["Floor Area", selectedUnit?.floorArea ? `${selectedUnit.floorArea} m²` : undefined],
    ["Price", price && price > 0 ? formatPropertyPrice(price) : sold || comingSoon ? undefined : "Price on Enquiry"],
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 md:py-16">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <PropertyGallery title={property.title} mainImage={property.image} images={property.images} />
        <div className="min-w-0">
          <h2 className="mb-4 text-2xl urw-bold md:text-4xl">{property.title}</h2>
          {units.length > 1 && (
            <AccessibleField label="Select unit">
              <select value={selectedIndex} onChange={(event) => setSelectedIndex(Number(event.target.value))}
                className="w-full rounded-lg border border-zinc-300 p-3 text-zinc-800">
                {units.map((unit, index) => <option key={index} value={index}>{unit.name}</option>)}
              </select>
            </AccessibleField>
          )}
          <dl className="my-5" aria-live="polite">
            {facts.map(([label, value]) => value != null && (
              <div key={label} className="flex justify-between gap-3 border-b border-zinc-200 py-3">
                <dt className="urw-bold">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <Link className={primaryAction} href={sold ? "/properties#properties-grid" : "#get-in-touch"}>
              {sold ? "View Available Properties" : comingSoon ? "Register Interest" : "Enquire Now"}
            </Link>
            {bookingAvailable && <button type="button" className={secondaryAction} onClick={openBookVisitModal}>Book a Visit</button>}
            {brochureUrl && <button type="button" className={secondaryAction} onClick={openDownloadModal}>Download Brochure</button>}
          </div>
        </div>
      </div>

      {/* Download Modal */}
      {isDownloadModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          ref={brochureDialog}
          role="dialog"
          aria-modal="true"
          aria-label="Download Brochure"
          tabIndex={-1}
          onClick={closeDownloadModal}
        >
          <motion.div
            className="max-h-[calc(100dvh-2rem)] overflow-y-auto bg-white rounded-2xl p-5 sm:p-12 w-full max-w-2xl mx-auto relative shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              aria-label="Close download brochure"
              onClick={closeDownloadModal}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Modal Title */}
            <h3 className="text-2xl md:text-3xl font-semibold text-black text-center mb-10 urw-bold">
              Download Brochure
            </h3>

            {/* Form Fields */}
            <div className="space-y-5 mb-8">
              {/* Name Field */}
              <AccessibleField label="Full Name"><input
                type="text"
                value={downloadForm.name}
                onChange={(e) =>
                  handleDownloadFormChange("name", e.target.value)
                }
                className="w-full p-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#FFD700] focus:outline-none outline-none transition-all duration-200 text-zinc-700 text-lg placeholder:text-gray-400"
                placeholder="Full Name"
              /></AccessibleField>

              {/* Email Field */}
              <div>
                <AccessibleField label="Email"><input
                  type="email"
                  value={downloadForm.email}
                  onChange={(e) =>
                    handleDownloadFormChange("email", e.target.value)
                  }
                  className="w-full p-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#FFD700] focus:outline-none outline-none transition-all duration-200 text-zinc-700 text-lg placeholder:text-gray-400"
                  placeholder="Email"
                /></AccessibleField>
                {downloadForm.email &&
                  !isValidEmail(downloadForm.email) && (
                    <p className="mt-1 text-sm text-red-600">
                      Please enter a valid email address.
                    </p>
                  )}
              </div>

              {/* Phone Field */}
              <div>
                <AccessibleField label="Phone"><input
                  type="tel"
                  value={downloadForm.phone}
                  onChange={(e) =>
                    handleDownloadFormChange("phone", e.target.value)
                  }
                  className="w-full p-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#FFD700] focus:outline-none outline-none transition-all duration-200 text-zinc-700 text-lg placeholder:text-gray-400"
                  placeholder="Phone"
                /></AccessibleField>
                {downloadForm.phone &&
                  !isValidEnquiryPhone(downloadForm.phone) && (
                    <p className="mt-1 text-sm text-red-600">
                      Please enter a valid phone number.
                    </p>
                  )}
              </div>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              disabled={downloadSubmitting}
              aria-busy={downloadSubmitting}
              className="w-full py-4 px-6 rounded-xl text-base md:text-lg urw-bold transition-all duration-200 flex items-center justify-center gap-3 bg-[#FFD700] text-white hover:bg-[#E6C200] cursor-pointer shadow-lg"
            >
              {downloadSubmitting ? "Submitting..." : "Download Brochure"}
              <FaArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </button>

            {/* Error Message */}
            {downloadError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex items-center justify-center gap-2 text-red-600"
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                <span className="text-sm md:text-base font-medium" role="alert" aria-live="polite">
                  {downloadError}
                </span>
              </motion.div>
            )}

            {/* Success Message */}
            {downloadSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex items-center justify-center gap-2 text-[#7C3AED]"
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-sm md:text-base font-medium">
                  Your submission was successful.
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}

      {/* Book a Visit Modal */}
      {isBookVisitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          ref={bookingDialog}
          role="dialog"
          aria-modal="true"
          aria-label="Book A Visit"
          tabIndex={-1}
          onClick={closeBookVisitModal}
        >
          <motion.div
            className="max-h-[calc(100dvh-2rem)] overflow-y-auto relative mx-auto w-full max-w-4xl rounded-3xl bg-white p-8 md:p-12 shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              aria-label="Close book a visit"
              onClick={closeBookVisitModal}
              className="absolute right-6 top-6 text-gray-400 transition-colors duration-200 hover:text-gray-600"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Title */}
            <h3 className="mb-8 text-center text-3xl font-semibold text-zinc-800 md:text-4xl urw-bold">
              Book A Visit
            </h3>

            {/* Form Grid */}
            <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Full Name */}
              <AccessibleField label="Full Name"><input
                type="text"
                value={bookVisitForm.name}
                onChange={(e) =>
                  handleBookVisitFormChange("name", e.target.value)
                }
                placeholder="Full Name"
                className="w-full rounded-xl border-none bg-gray-100 p-4 text-sm md:text-base text-zinc-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 focus:ring-[#ffcb05]"
              /></AccessibleField>

              {/* Phone */}
              <div>
                <AccessibleField label="Phone"><input
                  type="tel"
                  value={bookVisitForm.phone}
                  onChange={(e) =>
                    handleBookVisitFormChange("phone", e.target.value)
                  }
                  placeholder="Phone"
                  className="w-full rounded-xl border-none bg-gray-100 p-4 text-sm md:text-base text-zinc-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 focus:ring-[#ffcb05]"
                /></AccessibleField>
                {bookVisitForm.phone &&
                  !isValidEnquiryPhone(bookVisitForm.phone) && (
                    <p className="mt-1 text-xs md:text-sm text-red-600">
                      Please enter a valid phone number.
                    </p>
                  )}
              </div>

              {/* Date */}
              <AccessibleField label="Preferred date"><input
                type="date"
                value={bookVisitForm.date}
                onChange={(e) =>
                  handleBookVisitFormChange("date", e.target.value)
                }
                min={new Date().toISOString().split("T")[0]}
                className="w-full rounded-xl border-none bg-gray-100 p-4 text-sm md:text-base text-zinc-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 focus:ring-[#ffcb05]"
              /></AccessibleField>

              {/* Select time */}
              <div className="relative">
                <AccessibleField label="Preferred time"><select
                  value={bookVisitForm.time}
                  onChange={(e) =>
                    handleBookVisitFormChange("time", e.target.value)
                  }
                  className="w-full appearance-none rounded-xl border-none bg-gray-100 p-4 pr-10 text-sm md:text-base text-zinc-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 focus:ring-[#ffcb05]"
                >
                  <option value="">Select time</option>
                  {generateTimeOptions().map((time, index) => (
                    <option key={index} value={time}>
                      {time}
                    </option>
                  ))}
                </select></AccessibleField>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </div>

              {/* Preference 1 */}
              <AccessibleField label="Preference 1"><input
                type="text"
                value={bookVisitForm.preference1}
                onChange={(e) =>
                  handleBookVisitFormChange("preference1", e.target.value)
                }
                placeholder="Preference 1"
                className="w-full rounded-xl border-none bg-gray-100 p-4 text-sm md:text-base text-zinc-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 focus:ring-[#ffcb05]"
              /></AccessibleField>

              {/* Preference 2 */}
              <AccessibleField label="Preference 2"><input
                type="text"
                value={bookVisitForm.preference2}
                onChange={(e) =>
                  handleBookVisitFormChange("preference2", e.target.value)
                }
                placeholder="Preference 2"
                className="w-full rounded-xl border-none bg-gray-100 p-4 text-sm md:text-base text-zinc-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 focus:ring-[#ffcb05]"
              /></AccessibleField>

              {/* Email - full width */}
              <div className="md:col-span-2">
                <AccessibleField label="Email"><input
                  type="email"
                  value={bookVisitForm.email}
                  onChange={(e) =>
                    handleBookVisitFormChange("email", e.target.value)
                  }
                  placeholder="Email"
                  className="w-full rounded-xl border-none bg-gray-100 p-4 text-sm md:text-base text-zinc-700 outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-2 focus:ring-[#ffcb05]"
                /></AccessibleField>
                {bookVisitForm.email &&
                  !isValidEmail(bookVisitForm.email) && (
                    <p className="mt-1 text-xs md:text-sm text-red-600">
                      Please enter a valid email address.
                    </p>
                  )}
              </div>
            </div>

            {/* Book Visit Button */}
            <button
              onClick={handleBookVisit}
              disabled={!isBookVisitFormValid() || bookVisitSubmitting}
              className={`mx-auto flex w-full max-w-xs items-center justify-center gap-3 rounded-full py-4 px-6 text-sm md:text-base urw-bold transition-all duration-200 bg-[#ffcb05] text-white ${
                isBookVisitFormValid() && !bookVisitSubmitting
                  ? "hover:bg-[#e6b800] cursor-pointer"
                  : "opacity-70 cursor-not-allowed"
              }`}
            >
              {bookVisitSubmitting ? "Submitting..." : "Book A Visit"}
              <FaArrowRight className="h-4 w-4" />
            </button>

            {bookVisitError && (
              <p className="mt-4 text-center text-sm text-red-600" role="alert" aria-live="polite">
                {bookVisitError}
              </p>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}
