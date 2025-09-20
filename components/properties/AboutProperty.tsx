"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

interface Property {
  id: number;
  title: string;
  image: string;
  status: string;
  specs: {
    beds: string;
    baths: string;
    carparks: string;
  };
  units: Array<{
    name: string;
    bedroom: number;
    bathroom: number;
    carpark: number;
    floorArea: number;
    price: number;
  }>;
  about?: string;
  images?: string[];
}

interface AboutPropertyProps {
  property: Property;
}

export default function AboutProperty({ property }: AboutPropertyProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });
  const [isExpanded, setIsExpanded] = useState(false);

  if (!property.about) {
    return null;
  }

  const getFirstTwoLines = (text: string) => {
    const sentences = text.split('. ');
    return sentences.slice(0, 2).join('. ') + (sentences.length > 2 ? '...' : '');
  };

  return (
    <section ref={ref} className="relative h-auto bg-white py-0 px-8">
      <div className="max-w-full">

         <motion.div 
           className="max-w-7xl mx-auto"
           initial={{ opacity: 0, y: 30 }}
           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
           transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
         >
           <div className="bg-white pb-8">
             <p className="text-zinc-700 leading-relaxed text-lg md:text-[22px] sentient-light">
               {isExpanded ? property.about : getFirstTwoLines(property.about)}
             </p>
             
             {property.about.split('. ').length > 2 && (
               <button
                 onClick={() => setIsExpanded(!isExpanded)}
                 className="mt-4 text-gray-900 py-2 rounded-lg text-sm urw-bold hover:underline duration-200"
               >
                 {isExpanded ? 'Read Less' : 'Read More'}
               </button>
             )}
           </div>
         </motion.div>
      </div>
    </section>
  );
}
