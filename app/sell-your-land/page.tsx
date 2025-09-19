"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Testimonials from "@/components/Testimonials";
import NewsLetter from "@/components/NewsLetter";

export default function SellYourLandPage() {
  const sectionRef = useRef(null);
  const howItWorksRef = useRef(null);
  const contactFormRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const howItWorksInView = useInView(howItWorksRef, { once: true, margin: "-100px" });
  const contactFormInView = useInView(contactFormRef, { once: true, margin: "-100px" });

  return (
    <>
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/sellyourland/banner-bg.webp')"
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            Sell Your Land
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
            <span>Sell Your Land</span>
          </nav>
        </div>
      </section>

      {/* Main Content Section */}
      <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={sectionInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              {/* Main Heading */}
              <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
                Sell Your Land to Us
              </h2>
              
              {/* Description */}
              <p className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light">
                Are you looking to sell your land? Look no further! At PRA Developments we are actively seeking land for sale and would love to discuss opportunities with you. Reach out to us and start the conversation today.
              </p>
              
              {/* Contact Information */}
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <a 
                    href="mailto:paiman@pradevelopments.co.nz" 
                    className="text-lg md:text-xl text-zinc-700 hover:text-black transition-colors urw-bold"
                  >
                    paiman@pradevelopments.co.nz
                  </a>
                </div>
                
                {/* Phone */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <a 
                    href="tel:+64272696357" 
                    className="text-lg md:text-xl text-zinc-700 hover:text-black transition-colors urw-bold"
                  >
                    +64 27 269 6357
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={sectionInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative h-[300px] md:h-[450px] overflow-hidden rounded-lg shadow-lg"
            >
              <Image
                src="/sellyourland/section1.webp"
                alt="Modern residential development by PRA Developments"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section ref={howItWorksRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f9fbfd]">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={howItWorksInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
              How It Works
            </h2>
          </motion.div>

          {/* Steps Grid */}
          <div className="relative">
            

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
              {/* Step 1: Submit Your Information */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={howItWorksInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Image
                      src="/sellyourland/svg1.svg"
                      alt="Submit Information Icon"
                      width={48}
                      height={48}
                      className="w-12 h-12 filter brightness-0 invert"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 urw-bold mb-3">
                  Submit Your Information
                </h3>
                <p className="text-lg md:text-xl text-zinc-600 sentient-light">
                  Share the basic details about your land, such as location and size.
                </p>
              </motion.div>

              {/* Step 2: Evaluation */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={howItWorksInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Image
                      src="/sellyourland/svg2.svg"
                      alt="Evaluation Icon"
                      width={48}
                      height={48}
                      className="w-12 h-12 filter brightness-0 invert"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 urw-bold mb-3">
                  Evaluation
                </h3>
                <p className="text-lg md:text-xl text-zinc-600 sentient-light">
                  We will assess your land based on market trends and other factors.
                </p>
              </motion.div>

              {/* Step 3: Receive Our Offer */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={howItWorksInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Image
                      src="/sellyourland/svg3.svg"
                      alt="Receive Offer Icon"
                      width={48}
                      height={48}
                      className="w-12 h-12 filter brightness-0 invert"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 urw-bold mb-3">
                  Receive Our Offer
                </h3>
                <p className="text-lg md:text-xl text-zinc-600 sentient-light">
                  We will present you with a fair, no-obligation offer for your land.
                </p>
              </motion.div>

              {/* Step 4: Closing */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={howItWorksInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Image
                      src="/sellyourland/svg4.svg"
                      alt="Closing Icon"
                      width={48}
                      height={48}
                      className="w-12 h-12 filter brightness-0 invert"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 urw-bold mb-3">
                  Closing
                </h3>
                <p className="text-lg md:text-xl text-zinc-600 sentient-light">
                  If you accept our offer, we will handle the paperwork for a smooth closing process.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section ref={contactFormRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Image */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={contactFormInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative h-[300px] md:h-[500px] overflow-hidden"
            >
              <Image
                src="/sellyourland/section2.webp"
                alt="Modern residential development by PRA Developments"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Right Side - Contact Form */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={contactFormInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              {/* Form Title */}
              <h2 className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold leading-tight mb-8">
                Why Wait? Contact Us Today!
              </h2>
              
              {/* Contact Form */}
              <form className="space-y-6">
                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <input
                    type="tel"
                    name="phone"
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
                    placeholder="Email*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={3}
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  ></textarea>
                </div>

                {/* Required Fields Note and Submit Button */}
                <div className="flex items-center justify-between">
                  <p className="text-sm text-red-500">Field with * required</p>
                  <button
                    type="submit"
                    className="bg-yellow-400 text-zinc-800 hover:text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200 flex items-center justify-center urw-bold tracking-[0.1em] uppercase"
                  >
                    SUBMIT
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
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Testimonials />
      <NewsLetter />
      <Footer />
    </>
  );
}
