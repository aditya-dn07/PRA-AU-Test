"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Neighborhood() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Card 1 (10% → 30%)
  const card1Y = useTransform(scrollYProgress, [0.1, 0.3], ["150%", "-130%"]);
  const card1Opacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  // Card 2 (35% → 55%)
  const card2Y = useTransform(scrollYProgress, [0.35, 0.55], ["150%", "-130%"]);
  const card2Opacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1]);

  // Card 3 (60% → 80%)
  const card3Y = useTransform(scrollYProgress, [0.6, 0.8], ["150%", "-130%"]);
  const card3Opacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  return (
    <section ref={ref} className="relative h-[450vh] bg-white">
      {/* Pinned Section */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-8">
        <div className="max-w-5xl text-center">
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
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#ffcb05] mb-8 urw-bold">
            Uncover the Hidden Gems of Our City: Where Every Day Feels Like a New Adventure
          </h2>
          <p className="text-lg md:text-xl text-gray-800 leading-relaxed">
            Experience the charm of Christchurch with PRA Developments,
            specialists in{" "}
            <span className="italic font-semibold">
              High-End Property Development
            </span>
            . This vibrant city seamlessly blends contemporary architecture with
            lush green spaces, striking a perfect balance between style and
            nature.
          </p>
        </div>

        {/* Card 1 */}
        <motion.div
          style={{
            ...{ y: card1Y, opacity: card1Opacity },
            backgroundImage: "url('/homepage/neighborhood/1.webp')",
          }}
          className="absolute left-1/5 md:left-24 top-full -translate-x-1/5 md:-translate-x-0 w-84 md:w-110 h-96 md:h-130 bg-white rounded-2xl shadow-xl flex items-end justify-center bg-cover bg-center bg-no-repeat"
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-2xl"></div>
          <h3 className="text-xl md:text-3xl font-bold text-white drop-shadow-lg urw-bold relative z-10 p-6 text-left">Malls: Premier shopping, dining, and entertainment destinations await.</h3>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          style={{
            ...{ y: card2Y, opacity: card2Opacity },
            backgroundImage: "url('/homepage/neighborhood/2.webp')",
          }}
          className="absolute left-1/2 top-full -translate-x-1/2 w-84 md:w-110 h-96 md:h-130 bg-white rounded-2xl shadow-xl flex items-end justify-center bg-cover bg-center bg-no-repeat"
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-2xl"></div>
          <h3 className="text-xl md:text-3xl font-bold text-white drop-shadow-lg urw-bold relative z-10 p-6 text-left">Restaurants: Savour diverse cuisines in a vibrant, welcoming atmosphere.</h3>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          style={{
            ...{ y: card3Y, opacity: card3Opacity },
            backgroundImage: "url('/homepage/neighborhood/3.webp')",
          }}
          className="absolute left-4/5 md:left-auto md:right-24 top-full -translate-x-4/5 md:-translate-x-0 w-84 md:w-110 h-96 md:h-130 bg-white rounded-2xl shadow-xl flex items-end justify-center bg-cover bg-center bg-no-repeat"
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-2xl"></div>
          <h3 className="text-xl md:text-3xl font-bold text-white drop-shadow-lg urw-bold relative z-10 p-6 text-left">Parks: Serene green spaces for relaxation, recreation, and enjoyment.</h3>
        </motion.div>
      </div>
    </section>
  );
}
