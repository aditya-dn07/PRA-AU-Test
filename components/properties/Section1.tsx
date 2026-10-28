"use client";
import AccessibleField from "@/components/AccessibleField";
import { useDialog } from "@/lib/use-dialog";

import Image from "next/image";
import PropertyImageSlot from "@/components/PropertyImageSlot";
import { hasValidImageUrl } from "@/lib/sanity-image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { FaArrowRight, FaPlus } from "react-icons/fa";
import {
  getPropertyStatusBadgeClasses,
  getPropertyStatusLabel,
} from "@/lib/property-status";

interface Unit {
  name: string;
  bedroom: number;
  bathroom: number;
  carpark: number;
  floorArea: number;
  price: number;
}

interface Property {
  id: number;
  title: string;
  image: string;
  status: string;
  specs: {
    beds: string;
    baths: string;
    carparks: string;
  };
  units: Unit[];
  images?: string[];
  brochureUrl?: string;
}

interface Section1Props {
  property: Property;
}

export default function Section1({ property }: Section1Props) {
  const defaultUnit: Unit = {
    name: "",
    bedroom: 0,
    bathroom: 0,
    carpark: 0,
    floorArea: 0,
    price: 0,
  };
  const router = useRouter();

  const [selectedUnit, setSelectedUnit] = useState<Unit>(
    property.units && property.units.length > 0
      ? property.units[0]
      : defaultUnit
  );
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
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
  const [bookVisitSubmitting, setBookVisitSubmitting] = useState(false);
  const [bookVisitError, setBookVisitError] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-NZ", {
      style: "currency",
      currency: "NZD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const openCarousel = () => {
    setIsCarouselOpen(true);
  };

  const closeCarousel = () => {
    setIsCarouselOpen(false);
  };

  const nextImage = () => {
    if (property.images) {
      setCurrentImageIndex((prev) =>
        prev === property.images!.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (property.images) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? property.images!.length - 1 : prev - 1
      );
    }
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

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

  const isValidPhone = (phone: string) => {
    const digits = phone.replace(/[^\d]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  };

  const isDownloadFormValid = () => {
    return (
      downloadForm.name.trim() !== "" &&
      isValidEmail(downloadForm.email) &&
      isValidPhone(downloadForm.phone)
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
        }),
      });

      if (!emailResponse.ok) {
        setDownloadError("Failed to submit your request. Please try again.");
        return;
      }

      // Try to download PDF if available
      if (property.brochureUrl) {
        try {
          const response = await fetch(property.brochureUrl);
          if (!response.ok) {
            throw new Error("Brochure download failed");
          }
          const blob = await response.blob();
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
      isValidPhone(bookVisitForm.phone) &&
      isValidEmail(bookVisitForm.email) &&
      bookVisitForm.date.trim() !== "" &&
      bookVisitForm.time.trim() !== ""
    );
  };

  const handleBookVisit = async () => {
    if (!isBookVisitFormValid() || bookVisitSubmitting) {
      return;
    }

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
      setBookVisitSubmitting(false);
    }
  };

  const galleryDialog = useDialog(isCarouselOpen, closeCarousel);
  const brochureDialog = useDialog(isDownloadModalOpen, closeDownloadModal);
  const bookingDialog = useDialog(isBookVisitModalOpen, closeBookVisitModal);

  // Auto-advance the hero image slider on the right when multiple images exist
  useEffect(() => {
    if (!property.images || property.images.length <= 1 || isCarouselOpen) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev === property.images!.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [property.images, isCarouselOpen]);

  const hasGallery = Boolean(property.images && property.images.length > 0);
  const heroSrc = hasGallery
    ? (property.images![currentImageIndex] ?? "")
    : (property.image ?? "");
  const hasHeroImage = hasValidImageUrl(heroSrc);

  // Generate time options from 8 AM to 5 PM
  const generateTimeOptions = () => {
    const times = [];
    for (let hour = 8; hour <= 17; hour++) {
      const timeString = hour <= 12 ? `${hour}:00 AM` : `${hour - 12}:00 PM`;
      times.push(timeString);
    }
    return times;
  };

  return (
    <section ref={ref} className="overflow-x-clip relative h-auto bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Unit Information - 50% (Left Side) */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Property Title */}
            <div>
              <h2 className="text-4xl md:text-4xl font-bold text-zinc-700 mb-4 urw-bold">
                {property.title}
              </h2>
            </div>

            {/* Unit Selection Dropdown */}
            <div className="relative">
              <AccessibleField label="Select unit"><select
                value={selectedUnit.name}
                onChange={(e) => {
                  const unit = property.units.find(
                    (u) => u.name === e.target.value
                  );
                  if (unit) setSelectedUnit(unit);
                }}
                className="w-full p-3 pr-12 text-sm md:text-lg rounded-lg bg-[#b8a8a8] text-white urw-bold appearance-none cursor-pointer"
                style={{
                  paddingRight: "3.5rem",
                }}
              >
                {property.units.map((unit, index) => (
                  <option key={index} value={unit.name}>
                    {unit.name}
                  </option>
                ))}
              </select></AccessibleField>
              {/* Custom Dropdown Arrow */}
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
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
              </div>
            </div>

            {/* Selected Unit Details - List Structure */}
            <div className="bg-white rounded-lg p-2">
              <div className="space-y-2">
                {/* Bedroom */}
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Bedroom:
                  </span>
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    {selectedUnit.bedroom}
                  </span>
                </div>

                {/* Bathroom */}
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Bathroom:
                  </span>
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    {selectedUnit.bathroom}
                  </span>
                </div>

                {/* Carpark */}
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Carpark:
                  </span>
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    {selectedUnit.carpark}
                  </span>
                </div>

                {/* Floor Area */}
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Floor Area:
                  </span>
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    {selectedUnit.floorArea}m²
                  </span>
                </div>

                {/* Price */}
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Price:
                  </span>
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    {formatPrice(selectedUnit.price)}
                  </span>
                </div>

                {/* Brochure */}
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Brochure:
                  </span>
                  <button
                    onClick={openDownloadModal}
                    className="bg-[#f0c000] text-white px-4 py-2 rounded-lg text-sm urw-bold hover:bg-[#d9ad00] transition-colors duration-200"
                  >
                    Download
                  </button>
                </div>

                {/* Enquire Now */}
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Enquire Now:
                  </span>
                  <a
                    href="tel:+64272696357"
                    className="bg-[#f0c000] text-white px-4 py-2 rounded-lg text-sm urw-bold hover:bg-[#d9ad00] transition-colors duration-200 inline-block"
                  >
                    Enquire Now
                  </a>
                </div>

                {/* Book a Visit */}
                <div className="flex justify-between items-center py-3">
                  <span className="text-zinc-700 urw-bold text-sm md:text-lg">
                    Book a Visit:
                  </span>
                  <button
                    onClick={openBookVisitModal}
                    className="bg-[#f0c000] text-white px-4 py-2 rounded-lg text-sm urw-bold hover:bg-[#d9ad00] transition-colors duration-200"
                  >
                    Book a Visit
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Property Image - 50% (Right Side) */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <div
              className={`group relative h-72 md:h-[520px] overflow-hidden rounded-lg shadow-lg transition-shadow duration-300 ${
                hasGallery
                  ? "cursor-pointer hover:shadow-xl"
                  : "cursor-default"
              }`}
              onClick={() => {
                if (hasGallery) openCarousel();
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImageIndex}
                  className="relative h-full w-full"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <PropertyImageSlot
                    src={heroSrc}
                    alt={property.title}
                    imageClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Center hover + icon with subtle zoom handled above */}
              {hasHeroImage && hasGallery && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-lg">
                      <FaPlus className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              )}

              {/* Slider navigation (only when multiple images exist) */}
              {property.images && property.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg transition-colors duration-200 hover:bg-gray-100 cursor-pointer"
                  >
                    <FaArrowRight className="h-4 w-4 -rotate-180" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg transition-colors duration-200 hover:bg-gray-100 cursor-pointer"
                  >
                    <FaArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
              <div
                className={`absolute top-6 left-6 px-4 py-2 rounded text-sm urw-bold ${getPropertyStatusBadgeClasses(property.status)}`}
              >
                {getPropertyStatusLabel(property.status)}
              </div>

              {/* Click to view more indicator */}
              {property.images && property.images.length > 1 && (
                <div className="absolute bottom-6 right-6 bg-black/70 text-white px-3 py-2 rounded text-sm urw-bold">
                  Click to view {property.images.length} photos
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Carousel Modal */}
      {isCarouselOpen && property.images && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          ref={galleryDialog}
          role="dialog"
          aria-modal="true"
          aria-label="Property gallery"
          tabIndex={-1}
          onClick={closeCarousel}
        >
          <div
            className="relative max-w-6xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              aria-label="Close property gallery"
              onClick={closeCarousel}
              className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-200"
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

            {/* Main Image */}
            <div className="relative h-[70vh] rounded-lg overflow-hidden">
              <Image
                src={property.images[currentImageIndex]}
                alt={`${property.title} - Image ${currentImageIndex + 1}`}
                fill
                className="object-contain" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
              />
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-white p-3 text-black shadow-lg transition-colors duration-200 hover:bg-gray-100 cursor-pointer"
            >
              <FaArrowRight className="h-5 w-5 -rotate-180" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-white p-3 text-black shadow-lg transition-colors duration-200 hover:bg-gray-100 cursor-pointer"
            >
              <FaArrowRight className="h-5 w-5" />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded text-sm urw-bold">
              {currentImageIndex + 1} / {property.images.length}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex justify-center mt-4 space-x-2 overflow-x-auto pb-2">
              {property.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`relative w-16 h-16 rounded overflow-hidden flex-shrink-0 transition-opacity duration-200 ${
                    index === currentImageIndex
                      ? "opacity-100 ring-2 ring-white"
                      : "opacity-60 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover" sizes="64px"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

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
            className="max-h-[calc(100dvh-2rem)] overflow-y-auto bg-white rounded-2xl p-12 w-full max-w-2xl mx-auto relative shadow-2xl"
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
                  !isValidPhone(downloadForm.phone) && (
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
                  !isValidPhone(bookVisitForm.phone) && (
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
