"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Footer from "@/components/Footer";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Testimonials from "@/components/Testimonials";
import NewsLetter from "@/components/NewsLetter";

export default function AboutPage() {
  const firstSectionRef = useRef(null);
  const secondSectionRef = useRef(null);
  const premiumSectionRef = useRef(null);
  const buttonRef = useRef(null);
  
  const firstSectionInView = useInView(firstSectionRef, { once: true, margin: "-100px" });
  const secondSectionInView = useInView(secondSectionRef, { once: true, margin: "-100px" });
  const premiumSectionInView = useInView(premiumSectionRef, { once: true, margin: "-100px" });
  const buttonInView = useInView(buttonRef, { once: true, margin: "-100px" });

  return (
    <>
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/about/banner-bg.webp')"
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            About Us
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
            <span>About Us</span>
          </nav>
        </div>
      </section>

      {/* Two Image Section */}
      <section ref={firstSectionRef} className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Image */}
            <motion.div 
              className="relative h-[250px] md:h-[440px] overflow-hidden"
              initial={{ x: -100, opacity: 0 }}
              animate={firstSectionInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Image
                src="/about/about1.webp"
                alt="Construction site with team members"
                height={440}
                width={640}
                className="object-cover"
              />
            </motion.div>
            
            {/* Right Image */}
            <motion.div 
              className="relative h-[250px] md:h-[440px] overflow-hidden"
              initial={{ x: 100, opacity: 0 }}
              animate={firstSectionInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Image
                src="/about/about2.webp"
                alt="Team working in modern office setting"
                height={440}
                width={640}
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Us Content Section */}
      <section ref={secondSectionRef} className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Image Section */}
            <motion.div 
              className="space-y-8"
              initial={{ x: -100, opacity: 0 }}
              animate={secondSectionInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              {/* PRA DEVELOPMENTS Heading */}
              <div>
                <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-black urw-bold mb-2 text-center md:text-left">
                  PRA DEVELOPMENTS
                </h3>
                <div className="h-1 w-20 bg-[#ffcb05] mb-6 mx-auto md:mx-0"></div>
                <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight mb-8 text-center md:text-left">
                  About Us
                </h2>
              </div>

              {/* Image and Experience Badge */}
              <div className="flex items-center space-x-6">
                {/* Image */}
                <div className="relative h-[250px] md:h-[300px] w-auto flex-1 overflow-hidden">
                  <Image
                    src="/about/aboutus-home.webp"
                    alt="Modern townhouses by PRA Developments"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Experience Badge */}
                <div className="flex-shrink-0">
                  <div className="flex items-center space-x-2">
                    <div className="text-5xl md:text-6xl font-bold text-zinc-700 urw-bold">4</div>
                    <div className="flex flex-col">
                      <div className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold">+</div>
                      <div className="text-xs md:text-sm font-medium text-zinc-700 urw-bold tracking-wider uppercase">YEARS</div>
                      <div className="text-xs md:text-sm font-medium text-zinc-700 urw-bold tracking-wider uppercase">EXPERIENCE</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Text Content */}
            <motion.div 
              className="space-y-8"
              initial={{ x: 100, opacity: 0 }}
              animate={secondSectionInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              {/* First Paragraph */}
              <div>
                <p className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light text-center md:text-left">
                Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating across New Zealand and Australia. Founded by Ali and his two sons, Paiman and Arman, our trio combines a wealth of entrepreneurial experience with a shared passion for delivering the best real estate experiences possible. With a background of owning and managing several successful businesses overseas, we bring a global perspective and deep expertise to every project we undertake.
                </p>
              </div>

              {/* Second Paragraph */}
              <div>
                <p className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light text-center md:text-left">
                Our number one focus is our customers. We believe that real estate is more than just property—it&apos;s about building communities and forging lasting relationships. That&apos;s why we are committed to understanding your unique needs and exceeding your expectations at every turn.
                </p>
              </div>
            </motion.div>
          </div>
          <div className="">
            
            {/* Right Side - Additional Paragraphs */}
            <div className="space-y-8 mt-12">
              {/* First Paragraph */}
              <div>
                <p className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light text-center md:text-left">
                  At PRA Developments, we specialise in developing premium quality homes in sought-after locations only. We meticulously select projects that offer the highest standards of living, ensuring that each home we build is a masterpiece of design and functionality. Our commitment to quality means we pay attention to every detail, from the materials we choose to the craftsmanship we employ.
                </p>
              </div>

              {/* Second Paragraph */}
              <div>
                <p className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light text-center md:text-left">
                  Join us at PRA Developments as we continue to shape the landscapes of New Zealand and Australia, delivering quality, integrity, and unparalleled service in all that we do.
                </p>
              </div>
            </div>
          </div>
           <motion.div 
             ref={buttonRef}
             className="flex justify-center mt-12"
             initial={{ y: 50, opacity: 0 }}
             animate={buttonInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
           >
             <button className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase">
               Schedule an Appointment
             </button>
           </motion.div>

        </div>
      </section>
      {/* Premium Developments Section */}
      <section ref={premiumSectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={premiumSectionInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
              Premium Developments
            </h2>
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={premiumSectionInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <p className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light text-center md:text-left">
                At PRA Developments, we prioritise excellence by using only the best materials and the most skilled professionals in building your property. We partner with a select group of reputable construction firms renowned for their exceptional homes and townhouses. Every aspect, from the foundation to the roof and all the intricate details in between, is crafted with premium building materials. By combining expert craftsmanship with top-tier construction, we ensure that your investment will not only be visually stunning but also durable for years to come.
              </p>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={premiumSectionInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              className="relative h-[300px] md:h-[400px] overflow-hidden rounded-lg shadow-lg"
            >
              <Image
                src="/about/aboutus-home2.webp"
                alt="Premium townhouses by PRA Developments"
                fill
                className="object-cover"
              />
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
