import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { getContactUsPageData } from "@/lib/contact-us-page";
import { getPageSEOSettings, convertSEOSettingsToMetadata } from "@/lib/page-seo";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { Metadata } from "next";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import ContactForm from "@/components/contact-us/ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("contactUsSEOSettings");
  
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Contact Us | PRA Developments",
    "Get in touch with PRA Developments. Contact us for inquiries about our premium property developments in Australia. We're here to help with your property needs.",
    "/contact-us"
  );
}

export default async function ContactUsPage() {
  const pageData = await getContactUsPageData();
  const seoSettings = await getPageSEOSettings("contactUsSEOSettings");

  // Banner data with fallbacks
  const bannerTitle = pageData?.bannerSection?.title || "Contact Us";
  const breadcrumbLabel = pageData?.bannerSection?.breadcrumbLabel || "Contact Us";
  const approvedBanner = pageData?.bannerSection?.backgroundImageApprovedForAustralia
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : undefined;
  const bannerBackground = approvedBanner || "/homepage/contactus/elizabeth-quay-bridge.webp";

  // Form data with fallback
  const formTitle = pageData?.formSection?.formTitle || "We Love to Hear from You";

  // Contact info data with fallbacks
  const addressLabel = pageData?.infoSection?.address?.label || "ADDRESS";
  const addressLocation =
    pageData?.infoSection?.address?.location || "Perth, Australia";

  const inquiriesLabel =
    pageData?.infoSection?.generalInquiries?.label || "GENERAL INQUIRIES";
  const contacts = pageData?.infoSection?.generalInquiries?.contacts || [
    {
      phone: AU_GENERAL_ENQUIRY_PHONE,
      email: "paiman@pradevelopments.com.au",
    },
    {
      phone: "+61 412 040 520",
      email: "zia@pradevelopments.com.au",
    },
  ];

  const hoursLabel =
    pageData?.infoSection?.businessHours?.label || "OPERATING HOURS";
  const hours = pageData?.infoSection?.businessHours?.hours || [
    {
      dayRange: "Monday - Friday",
      time: "8 AM - 7 PM",
    },
    {
      dayRange: "Saturday",
      time: "By Appointment Only",
    },
    {
      dayRange: "Sunday",
      time: "By Appointment Only",
    },
  ];

  // Map data with fallbacks (Perth, Western Australia: -31.959326, 115.873263, zoom 13)
  const defaultPerthMapEmbed =
    "https://www.google.com/maps?ll=-31.959326,115.873263&z=13&t=m&hl=en-US&gl=US&mapclient=embed&q=Perth+Western+Australia+Australia&output=embed";
  const mapEmbedUrl =
    pageData?.mapSection?.mapEmbedUrl || defaultPerthMapEmbed;
  const mapTitle =
    pageData?.mapSection?.mapTitle ||
    "PRA Developments Location - Perth, Australia";
  const mapHeight = pageData?.mapSection?.mapHeight || 650;

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {bannerTitle}
          </h1>
        </div>
        
        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>
          
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] gap-12 lg:gap-16">
            {/* Left Column - Contact Form */}
            <ContactForm formTitle={formTitle} />

            {/* Right Column - Contact Information */}
            <div className="flex min-w-0 flex-col justify-start space-y-8 break-words">
              {/* Address */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold mb-3">
                  {addressLabel}
                </h3>
                <p className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold">
                  {addressLocation}
                </p>
              </div>

              {/* General Inquiries */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold mb-3">
                  {inquiriesLabel}
                </h3>
                <div className="space-y-3">
                  {contacts.map((contact, index) => (
                    <div key={index}>
                      {australianTelHref(publishedAustralianPhone(contact.phone)) && (
                        <a
                          href={australianTelHref(publishedAustralianPhone(contact.phone))}
                          className="block text-xl md:text-2xl font-bold text-zinc-700 urw-bold underline hover:text-gray-500 transition-colors"
                        >
                          {publishedAustralianPhone(contact.phone)}
                        </a>
                      )}
                      {contact.email && (
                        <a 
                          href={`mailto:${contact.email}`}
                          className="text-xl md:text-2xl text-zinc-700 underline hover:text-gray-500 transition-colors"
                        >
                          {contact.email}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Hours */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold mb-3">
                  {hoursLabel}
                </h3>
                <div className="space-y-2">
                  {hours.map((hour, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-4 h-4 text-[#ffcb05]">
                        <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full fill-current" viewBox="0 0 512 512">
                          <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8Zm92.49 313-20 25a16 16 0 0 1-22.49 2.5l-67-49.72a40 40 0 0 1-15-31.23V112a16 16 0 0 1 16-16h32a16 16 0 0 1 16 16v144l58 42.5a16 16 0 0 1 2.49 22.5Z"/>
                        </svg>
                      </div>
                      <span className="text-zinc-700 text-lg urw-bold">
                        {hour.dayRange}: {hour.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-50">
        <div className="max-w-full">
          <div className="overflow-hidden">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height={mapHeight}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={mapTitle}
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
