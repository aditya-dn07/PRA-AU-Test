"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaArrowRight } from "react-icons/fa";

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
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [isBookVisitModalOpen, setIsBookVisitModalOpen] = useState(false);
  const [bookVisitForm, setBookVisitForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
  });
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
    setCurrentImageIndex(0);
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

  const isDownloadFormValid = () => {
    return (
      downloadForm.name.trim() !== "" &&
      downloadForm.email.trim() !== "" &&
      downloadForm.phone.trim() !== ""
    );
  };

  const handleDownload = async () => {
    // Clear previous errors
    setDownloadError(null);

    if (!isDownloadFormValid()) {
      return;
    }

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
          setTimeout(() => {
            closeDownloadModal();
          }, 500);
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
    }
  };

  const openBookVisitModal = () => {
    setIsBookVisitModalOpen(true);
  };

  const closeBookVisitModal = () => {
    setIsBookVisitModalOpen(false);
    setBookVisitForm({ name: "", phone: "", email: "", date: "", time: "" });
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
      bookVisitForm.phone.trim() !== "" &&
      bookVisitForm.email.trim() !== "" &&
      bookVisitForm.date.trim() !== "" &&
      bookVisitForm.time.trim() !== ""
    );
  };

  const handleBookVisit = () => {
    if (isBookVisitFormValid()) {
      // Here you can implement the actual booking logic
      console.log("Booking visit for:", bookVisitForm);
      // For now, just close the modal
      closeBookVisitModal();
    }
  };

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
    <section ref={ref} className="relative h-auto bg-white py-16 px-8">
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
              <select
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
              </select>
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
              className="relative h-64 md:h-[500px] rounded-lg overflow-hidden shadow-lg cursor-pointer hover:shadow-xl transition-shadow duration-300"
              onClick={openCarousel}
            >
              <Image
                src={
                  property.images && property.images.length > 0
                    ? property.images[0]
                    : property.image
                }
                alt={property.title}
                fill
                className="object-cover"
              />
              {/* Status Badge */}
              {/* <div className={`absolute top-6 left-6 text-white px-4 py-2 rounded text-sm urw-bold ${
                property.status === 'for-sale' ? 'bg-green-600' : 'bg-red-600'
              }`}>
                {property.status === 'for-sale' ? 'For Sale' : 'Sold Out'}
              </div> */}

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
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl max-h-[90vh] w-full">
            {/* Close Button */}
            <button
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
                className="object-contain"
              />
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors duration-200"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors duration-200"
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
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
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Download Modal */}
      {isDownloadModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-white rounded-2xl p-12 w-full max-w-2xl mx-auto relative shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {/* Close Button */}
            <button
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
            <h3 className="text-2xl md:text-3xl font-light text-black text-center mb-10 varela-round">
              Download Brochure
            </h3>

            {/* Form Fields */}
            <div className="space-y-5 mb-8">
              {/* Name Field */}
              <input
                type="text"
                value={downloadForm.name}
                onChange={(e) =>
                  handleDownloadFormChange("name", e.target.value)
                }
                className="w-full p-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#FFD700] focus:outline-none outline-none transition-all duration-200 text-zinc-700 text-lg placeholder:text-gray-400"
                placeholder="Full Name"
              />

              {/* Email Field */}
              <input
                type="email"
                value={downloadForm.email}
                onChange={(e) =>
                  handleDownloadFormChange("email", e.target.value)
                }
                className="w-full p-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#FFD700] focus:outline-none outline-none transition-all duration-200 text-zinc-700 text-lg placeholder:text-gray-400"
                placeholder="Email"
              />

              {/* Phone Field */}
              <input
                type="tel"
                value={downloadForm.phone}
                onChange={(e) =>
                  handleDownloadFormChange("phone", e.target.value)
                }
                className="w-full p-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#FFD700] focus:outline-none outline-none transition-all duration-200 text-zinc-700 text-lg placeholder:text-gray-400"
                placeholder="Phone"
              />
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="w-full py-4 px-6 rounded-xl text-base md:text-lg montserrat font-light transition-all duration-200 flex items-center justify-center gap-3 bg-[#FFD700] text-white hover:bg-[#E6C200] cursor-pointer shadow-lg"
            >
              Download Brochure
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
                <span className="text-sm md:text-base font-medium">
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
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-white rounded-lg p-6 w-full max-w-md mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-zinc-700 urw-bold">
                Book a Visit
              </h3>
              <button
                onClick={closeBookVisitModal}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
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
            </div>

            {/* Form Fields */}
            <div className="space-y-4 mb-6">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={bookVisitForm.name}
                  onChange={(e) =>
                    handleBookVisitFormChange("name", e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ffcb05] focus:border-transparent outline-none transition-all duration-200"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={bookVisitForm.phone}
                  onChange={(e) =>
                    handleBookVisitFormChange("phone", e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ffcb05] focus:border-transparent outline-none transition-all duration-200"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={bookVisitForm.email}
                  onChange={(e) =>
                    handleBookVisitFormChange("email", e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ffcb05] focus:border-transparent outline-none transition-all duration-200"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Date Field */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  value={bookVisitForm.date}
                  onChange={(e) =>
                    handleBookVisitFormChange("date", e.target.value)
                  }
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ffcb05] focus:border-transparent outline-none transition-all duration-200"
                />
              </div>

              {/* Time Field */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Preferred Time *
                </label>
                <select
                  value={bookVisitForm.time}
                  onChange={(e) =>
                    handleBookVisitFormChange("time", e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ffcb05] focus:border-transparent outline-none transition-all duration-200"
                >
                  <option value="">Select a time</option>
                  {generateTimeOptions().map((time, index) => (
                    <option key={index} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Book Visit Button */}
            <button
              onClick={handleBookVisit}
              disabled={!isBookVisitFormValid()}
              className={`w-full py-3 px-4 rounded-lg text-sm urw-bold transition-all duration-200 ${
                isBookVisitFormValid()
                  ? "bg-[#ffcb05] text-gray-900 hover:bg-[#e6b800] cursor-pointer"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Book Visit
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
