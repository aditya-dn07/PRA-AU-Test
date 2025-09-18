"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  const headerVariants = {
    hidden: { 
      opacity: 0, 
      y: -30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };
  const Icon1 = () => (
    <Image
      src="/homepage/whychooseus/1.svg"
      alt="Local Expertise Icon"
      width={64}
      height={64}
      className="w-16 h-16"
    />
  );

  const Icon2 = () => (
    <Image
      src="/homepage/whychooseus/2.svg"
      alt="Premium Finishes Icon"
      width={64}
      height={64}
      className="w-16 h-16"
    />
  );

  const Icon3 = () => (
    <Image
      src="/homepage/whychooseus/3.svg"
      alt="Kiwi Owned Icon"
      width={64}
      height={64}
      className="w-16 h-16"
    />
  );

  const Icon4 = () => (
    <Image
      src="/homepage/whychooseus/4.svg"
      alt="Customer Centric Icon"
      width={64}
      height={64}
      className="w-16 h-16"
    />
  );

  const Icon5 = () => (
    <Image
      src="/homepage/whychooseus/5.svg"
      alt="Innovative Solutions Icon"
      width={64}
      height={64}
      className="w-16 h-16"
    />
  );

  const Icon6 = () => (
    <Image
      src="/homepage/whychooseus/6.svg"
      alt="Competitive Pricing Icon"
      width={64}
      height={64}
      className="w-16 h-16"
    />
  );


  return (
    <section className="bg-gray-100 py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Small Title */}
          <div className="mb-6">
            <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-gray-700 urw-bold">
              WHY CHOOSE US
              <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto"></span>
            </h3>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold">
            Experience Excellence With Us!
          </h2>
        </motion.div>

        {/* Three Feature Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Card 1: Local Expertise */}
          <motion.div 
            className="text-center"
            variants={cardVariants}
          >
            <div className="flex justify-center mb-6">
              <Icon1 />
            </div>
            <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Local Expertise
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed sentient-light">
              PRA Development&apos;s High End Property Developers in Christchurch ensure your investment flourishes! As leading experts, we navigate the local market, aligning projects with Christchurch&apos;s growth potential for a smart, future-proof investment.
            </p>
          </motion.div>

          {/* Card 2: Premium Finishes */}
          <motion.div 
            className="text-center"
            variants={cardVariants}
          >
            <div className="flex justify-center mb-6">
              <Icon2 />
            </div>
            <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Premium Finishes
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed sentient-light">
              As leading Property Developers in Christchurch, we create timeless, high-quality homes that blend exceptional design with enduring craftsmanship, setting the standard for excellence in construction and innovation.
            </p>
          </motion.div>

          {/* Card 3: Kiwi Owned */}
          <motion.div 
            className="text-center"
            variants={cardVariants}
          >
            <div className="flex justify-center mb-6">
              <Icon3 />
            </div>
            <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Kiwi Owned
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed sentient-light">
              As specialists in Property Development Christchurch, we create luxurious homes that seamlessly blend Kiwi style with innovation, ensuring each residence is a masterpiece of quality, comfort, and community-inspired design.
            </p>
          </motion.div>

          {/* Divider lines positioned in the middle */}
          <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
          <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
        </motion.div>

        {/* Second Row - Three Additional Feature Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Card 4: Customer Centric */}
          <motion.div 
            className="text-center"
            variants={cardVariants}
          >
            <div className="flex justify-center mb-6">
              <Icon4 />
            </div>
            <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Customer Centric
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed sentient-light">
              As a leading name in High-End Property Development in Christchurch, we put you first! With bespoke service and meticulous attention to detail, we bring your vision to life—seamlessly, stylishly, and without stress. Let&apos;s create something extraordinary together.
            </p>
          </motion.div>

          {/* Card 5: Innovative Solutions */}
          <motion.div 
            className="text-center"
            variants={cardVariants}
          >
            <div className="flex justify-center mb-6">
              <Icon5 />
            </div>
            <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Innovative Solutions
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed sentient-light">
              As leading High End Property Developers, we design modern, elegant homes by blending advanced technology with contemporary trends—creating stylish, functional spaces that redefine comfort and sophistication.
            </p>
          </motion.div>

          {/* Card 6: Competitive Pricing */}
          <motion.div 
            className="text-center"
            variants={cardVariants}
          >
            <div className="flex justify-center mb-6">
              <Icon6 />
            </div>
            <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Competitive Pricing
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed sentient-light">
              Our Property Developer in Christchurch team crafts high-quality homes in prime locations at competitive prices, seamlessly blending affordability with excellence to bring your dream home to life. Let&apos;s make it happen.
            </p>
          </motion.div>

          {/* Divider lines positioned in the middle */}
          <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
          <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
        </motion.div>
      </div>
    </section>
  );
}
