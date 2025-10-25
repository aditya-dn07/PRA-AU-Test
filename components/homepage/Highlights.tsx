"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Highlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      id: 1,
      title: "Kids Playroom",
      image: "/heiglight_section/play.jpg",
      description:
        "Need space for a play date? Our playroom has crafting stations, video games, and spaces for your kids to do their homework.",
    },
    {
      id: 2,
      title: "Game Room",
      image: "/heiglight_section/game-room.jpg",
      description:
        "Our Game Room provides tenants with an escape from their everyday lives by offering pool tables, video games, and big screen TV.",
    },
    {
      id: 3,
      title: "Sauna",
      image: "/heiglight_section/sauna.jpg",
      description:
        "It's a great place to relax after a long day at work or after a workout in our fitness center.",
    },
  ];

  return (
    <section ref={ref} className="relative bg-white py-12 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          {/* Small Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold">
              Highlights
              <span className="block h-1 w-20 bg-gray-300 mt-2 mx-auto"></span>
            </h3>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-zinc-700 urw-bold leading-tight"
          >
            Daily life unfold in
            <br />
            unforgettable spaces
          </motion.h2>
        </div>

        {/* Highlights Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
              className="group"
            >
              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden mb-4 rounded-lg">
                <Image
                  src={highlight.image}
                  alt={highlight.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="space-y-3">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 urw-bold">
                  {highlight.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {highlight.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
