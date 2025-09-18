"use client";

import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="relative min-h-screen bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] md:gap-16 gap-8 items-start">
          {/* First Column - About Us Title */}
          <div className="flex items-center justify-start lg:justify-center">
            <div>
              <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold text-center lg:text-left">
                About Us
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto lg:mx-0"></span>
              </h3>
            </div>
          </div>

          {/* Second Column - Heading and Middle Image */}
          <div className="space-y-8">
            {/* Main Heading */}
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
                People behind the creation
              </h2>
            </div>

            {/* Middle Image */}
            <div className="relative h-96 md:h-[500px] overflow-hidden">
              <Image
                src="/homepage/aboutus/middle.webp"
                alt="People behind the creation"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Third Column - Side Image and Text */}
          <div className="space-y-8">
            {/* Side Image */}
            <div className="relative h-60 overflow-hidden">
              <Image
                src="/homepage/aboutus/side.webp"
                alt="Ali and his sons Paiman and Arman"
                fill
                className="object-cover"
              />
            </div>

            {/* Descriptive Text */}
            <div>
              <p className="text-lg md:text-[22px] leading-relaxed text-gray-700 sentient-light">
                At the heart of PRA Developments is Ali and his sons, Paiman and Arman, combining global expertise and a passion for creating exceptional real estate experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
