"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const newsletterRef = useRef(null);
  const newsletterInView = useInView(newsletterRef, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <section ref={newsletterRef} className="py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#b8a8a8" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Side - Text */}
          <motion.div 
            className="text-center"
            initial={{ x: -100, opacity: 0 }}
            animate={newsletterInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-800 urw-bold">
              Subscribe to our Newsletter
            </h2>
          </motion.div>
          
          {/* Right Side - Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-4 py-3 rounded-full border-1  focus:outline-none focus:ring-2 focus:ring-black/50 text-gray-900 placeholder-gray-800 min-w-[250px]"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-sm tracking-[0.2em] uppercase whitespace-nowrap"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
