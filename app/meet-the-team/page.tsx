"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Testimonials from "@/components/Testimonials";
import NewsLetter from "@/components/NewsLetter";

export default function MeetTheTeamPage() {
  const teamSectionRef = useRef(null);
  const teamSectionInView = useInView(teamSectionRef, { once: true, margin: "-100px" });

  return (
    <>
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/meettheteam/banner-bg.webp')"
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            Meet The Team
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
            <span>Meet The Team</span>
          </nav>
        </div>
      </section>

      {/* Meet Our Executive Team Section */}
      <section ref={teamSectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={teamSectionInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
              Meet Our Executive Team
            </h2>
          </motion.div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* CEO - Paiman Nazari */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={teamSectionInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="text-center"
            >
              <div className="relative h-[400px] md:h-[450px] w-full mb-6 overflow-hidden rounded-lg">
                <Image
                  src="/meettheteam/ceo.webp"
                  alt="Paiman Nazari - CEO"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 urw-bold text-left">
                  Paiman Nazari
                </h3>
                <p className="text-lg md:text-xl text-zinc-600 urw-bold text-left">
                  CEO
                </p>
                <p className="text-base md:text-lg text-zinc-600 text-left urw-bold">
                  +64 27 269 6357
                </p>
                <p className="text-base md:text-lg text-zinc-600 text-left urw-bold">
                  paiman@pradevelopments.co.nz
                </p>
              </div>
            </motion.div>

            {/* CFO - Arman Nazari */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={teamSectionInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              className="text-center"
            >
              <div className="relative h-[400px] md:h-[450px] w-full mb-6 overflow-hidden rounded-lg">
                <Image
                  src="/meettheteam/cfo.webp"
                  alt="Arman Nazari - CFO"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 urw-bold text-left">
                  Arman Nazari
                </h3>
                <p className="text-lg md:text-xl text-zinc-600 urw-bold text-left">
                  CFO
                </p>
                <p className="text-base md:text-lg text-zinc-600 urw-bold text-left">
                  +64 27 247 0511
                </p>
                <p className="text-base md:text-lg text-zinc-600 urw-bold text-left">
                  arman@pradevelopments.co.nz
                </p>
              </div>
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
