"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { WorkWithUsWhyWorkWithUsSection } from "@/lib/work-with-us-page";
import RichTextRenderer from "@/components/RichTextRenderer";

interface WhyWorkWithUsProps {
  data?: WorkWithUsWhyWorkWithUsSection | null;
}

export default function WhyWorkWithUs({ data }: WhyWorkWithUsProps) {
  const smallTitle = data?.smallTitle || "Why Work With Us";
  const mainHeading =
    data?.mainHeading ||
    "Embrace a work culture that thrives on teamwork, innovation, and inclusivity.";
  const description =
    data?.description ||
    "Collaborating with us means partnering with a team dedicated to excellence in every aspect of real estate development. Our commitment to providing premium quality results, while building strong partnerships, ensures a mutually beneficial relationship to everyone involved. We prioritise:";

  const sanityBenefits = data?.benefits?.length ? data.benefits : undefined;

  const fallbackBenefits = [
    {
      icon: "/workwithus/whyworkwithus/icon1.svg",
      title: "Transparent Communication",
    },
    {
      icon: "/workwithus/whyworkwithus/icon2.svg", 
      title: "Fair Compensation",
    },
    {
      icon: "/workwithus/whyworkwithus/icon3.svg",
      title: "Timely Project Completion",
    },
  ];

  const benefits = sanityBenefits || fallbackBenefits;

  const getBenefitIconSrc = (benefit: (typeof benefits)[number], index: number) => {
    const icon: any = (benefit as any).icon;

    // If icon is a Sanity image object, try to build URL from it
    if (icon && typeof icon === "object" && (icon.asset?.url || icon.asset?._ref)) {
      const sanitySrc = getSanityImageUrl(icon);
      if (sanitySrc) {
        return sanitySrc;
      }
    }

    // Otherwise fall back to the original static icon path
    if (typeof (benefit as any).icon === "string") {
      return (benefit as any).icon;
    }

    return fallbackBenefits[index]?.icon || "/workwithus/whyworkwithus/icon1.svg";
  };

  const rightImageSrc =
    (data?.image && getSanityImageUrl(data.image)) ||
    "/workwithus/whyworkwithus/image.webp";

  return (
    <>
      <section className="relative min-h-screen flex flex-col md:flex-row py-16 overflow-hidden">
        {/* Left Half - Text Content */}
        <div className="flex-1 flex items-center justify-center bg-white px-8 order-1 md:order-1">
          <div className="max-w-xl">
            {/* Small Title */}
            <motion.div 
              className="mb-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
                {smallTitle}
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
              </p>
            </motion.div>

            {/* Main Heading */}
            <motion.h2 
              className="text-4xl md:text-6xl font-bold mb-8 text-zinc-700 urw-bold"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {mainHeading}
            </motion.h2>

            {/* Paragraphs */}
            <motion.div 
              className="space-y-6 text-zinc-700 mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <RichTextRenderer
                content={description}
                paragraphClassName="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light"
              />
            </motion.div>

             {/* Benefits List */}
             <motion.div 
               className="grid grid-cols-1 md:grid-cols-3 gap-4"
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.8 }}
             >
               {benefits.map((benefit, index) => (
                 <motion.div 
                   key={index} 
                   className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
                   initial={{ opacity: 0, y: 50 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.6, delay: 1.0 + (index * 0.1) }}
                 >
                   <div className="w-[14vw] h-[14vw] max-w-16 max-h-16 min-w-10 min-h-10 md:w-16 md:h-16 bg-[#ffcb05] rounded-full flex items-center justify-center mb-4">
                     <Image
                       src={getBenefitIconSrc(benefit as any, index)}
                       alt={benefit.title || `Benefit ${index + 1}`}
                       width={64}
                       height={64}
                       className="w-[7vw] h-[7vw] max-w-8 max-h-8 min-w-6 min-h-6 md:w-8 md:h-8"
                     />
                   </div>
                   <h4 className="text-lg font-semibold text-zinc-900 urw-bold">
                     {benefit.title}
                   </h4>
                 </motion.div>
               ))}
             </motion.div>
          </div>
        </div>

        {/* Vertical Divider Line - Hidden on mobile */}
        <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px transform bg-gray-300 -translate-x-1/2 pointer-events-none"></div>

        {/* Right Half - Image */}
        <div className="flex-1 flex items-center justify-center pl-10 pr-4 md:pl-20 md:pr-10 order-2 md:order-2">
          <div className="max-w-xl w-full">
            <motion.div 
              className="relative h-[60vw] max-h-[500px] min-h-[260px] md:h-[28vw] md:max-h-[520px] rounded-lg overflow-hidden mt-10 md:mt-0"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Image
                src={rightImageSrc}
                alt="Team Working Together"
                fill
                className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
