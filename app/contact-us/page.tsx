"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import React, { useState } from "react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export default function ContactUsPage() {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <>
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/contactus/banner-bg.webp')"
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            Contact Us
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
            <span>Contact Us</span>
          </nav>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16">
            {/* Left Column - Contact Form */}
            <div className="bg-white py-8 px-6 md:px-16 shadow-sm rounded-lg">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-zinc-700 urw-bold">
                We Love to Hear from You
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6 sentient-light">
                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Name"
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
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

                {/* Message Field */}
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Message"
                    rows={4}
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent resize-none placeholder-gray-500"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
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
            </div>

            {/* Right Column - Contact Information */}
            <div className="flex flex-col justify-start space-y-8">
              {/* Address */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold mb-3">
                  ADDRESS
                </h3>
                <p className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold">
                  Christchurch (New Zealand)
                </p>
              </div>

              {/* General Inquiries */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold mb-3">
                  GENERAL INQUIRIES
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold">
                      +64 27 269 6357
                    </p>
                    <a 
                      href="mailto:paiman@pradevelopments.co.nz" 
                      className="text-xl md:text-2xl text-zinc-700 underline hover:text-gray-500 transition-colors"
                    >
                      paiman@pradevelopments.co.nz
                    </a>
                  </div>
                  <div>
                    <p className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold">
                      +64 27 247 0511
                    </p>
                    <a 
                      href="mailto:arman@pradevelopments.co.nz" 
                      className="text-xl md:text-2xl text-zinc-700 underline hover:text-gray-500 transition-colors"
                    >
                      arman@pradevelopments.co.nz
                    </a>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold mb-3">
                  BUSINESS HOURS
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 text-yellow-400">
                      <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full fill-current" viewBox="0 0 512 512">
                        <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8Zm92.49 313-20 25a16 16 0 0 1-22.49 2.5l-67-49.72a40 40 0 0 1-15-31.23V112a16 16 0 0 1 16-16h32a16 16 0 0 1 16 16v144l58 42.5a16 16 0 0 1 2.49 22.5Z"/>
                      </svg>
                    </div>
                    <span className="text-zinc-700 text-lg urw-bold">Monday - Friday: 8 AM - 6 PM</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 text-yellow-400">
                      <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full fill-current" viewBox="0 0 512 512">
                        <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8Zm92.49 313-20 25a16 16 0 0 1-22.49 2.5l-67-49.72a40 40 0 0 1-15-31.23V112a16 16 0 0 1 16-16h32a16 16 0 0 1 16 16v144l58 42.5a16 16 0 0 1 2.49 22.5Z"/>
                      </svg>
                    </div>
                    <span className="text-zinc-700 text-lg urw-bold">Saturday - By Appointment Only</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 text-yellow-400">
                      <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-full h-full fill-current" viewBox="0 0 512 512">
                        <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8Zm92.49 313-20 25a16 16 0 0 1-22.49 2.5l-67-49.72a40 40 0 0 1-15-31.23V112a16 16 0 0 1 16-16h32a16 16 0 0 1 16 16v144l58 42.5a16 16 0 0 1 2.49 22.5Z"/>
                      </svg>
                    </div>
                    <span className="text-zinc-700 text-lg urw-bold">Sunday - By Appointment Only</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className=" bg-gray-50">
        <div className="max-w-full">
          
          <div className=" overflow-hidden ">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2895.1234567890!2d172.62856!3d-43.527758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDMxJzM5LjkiUyAxNzLCsDM3JzQyLjgiRQ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="650"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PRA Developments Location - Christchurch, New Zealand"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
