"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Footer from "@/components/Footer";
import WhyWorkWithUs from "@/components/workwithus/WhyWorkWithUs";
import BecomeContractor from "@/components/workwithus/BecomeContractor";
import RaisingTheBar from "@/components/workwithus/RaisingTheBar";

export default function WorkWithUsPage() {
  return (
    <>
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/workwithus/banner-bg.webp')"
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            Work With Us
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
            <span>Work With Us</span>
          </nav>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <WhyWorkWithUs />

      {/* Become Contractor Section */}
      <BecomeContractor />

      {/* Raising The Bar Section */}
      <RaisingTheBar />
      
      <Footer />
    </>
  );
}
