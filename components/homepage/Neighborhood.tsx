"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Neighborhood() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });

  return (
    <section ref={ref} className="relative h-auto md:h-screen bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto text-center">
        {/* Main Title with Background Image */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0 }}
        >
          <h1 className="text-4xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-cover bg-center bg-no-repeat urw-bold leading-tight">
            <span 
              className="inline-block"
              style={{
                backgroundImage: "url('/homepage/neighborhood/word-bg.jpg')",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            >
              Neighbourhood
            </span>
          </h1>
        </motion.div>

        {/* Yellow Subtitle */}
        <motion.h2 
          className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#ffcb05] mb-8 urw-bold"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Uncover the Hidden Gems of Our City: Where Every Day Feels Like a New Adventure
        </motion.h2>

        {/* Descriptive Paragraph */}
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
            Experience the charm of Christchurch with PRA Developments, specialists in{" "}
            <span className="sentient-medium-italic">High-End Property Development</span>. 
            This vibrant city seamlessly blends contemporary architecture with lush green spaces, 
            striking a perfect balance between style and nature. With diverse neighbourhoods steeped 
            in history and brimming with community spirit, Christchurch offers an inviting place to call home.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
