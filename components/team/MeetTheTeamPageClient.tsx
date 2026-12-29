"use client";

import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import Navbar from "@/components/Navbar";
import NewsLetter from "@/components/NewsLetter";
import Testimonials from "@/components/Testimonials";
import { TeamPageData } from "@/lib/team-page";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface MeetTheTeamPageClientProps {
  data: TeamPageData | null;
}

export default function MeetTheTeamPageClient({
  data,
}: MeetTheTeamPageClientProps) {
  const teamSectionRef = useRef(null);
  const teamSectionInView = useInView(teamSectionRef, {
    once: true,
    margin: "-100px",
  });

  const banner = data?.bannerSection;
  const executive = data?.executiveTeamSection;

  const bannerBgUrl =
    banner?.backgroundImage?.asset?.url ?? "/about/apartment_3-1.webp";

  const teamMembers =
    executive?.teamMembers && executive.teamMembers.length > 0
      ? executive.teamMembers
      : [
          {
            name: "Paiman Nazari",
            role: "CEO",
            image: {
              asset: {
                url: "/meettheteam/ceo.webp",
              },
            },
            phone: AU_GENERAL_ENQUIRY_PHONE,
            email: "paiman@pradevelopments.com.au",
          },
          {
            name: "Arman Nazari",
            role: "CFO",
            image: {
              asset: {
                url: "/meettheteam/cfo.webp",
              },
            },
            phone: "+61 424 247 051",
            email: "arman@pradevelopments.com.au",
          },
        ];

  return (
    <>
      <Navbar />

      {/* Banner Section */}
      <section
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBgUrl}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {banner?.title ?? "Meet The Team"}
          </h1>
        </div>

        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6" />

          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
            <span className="text-gray-300">/</span>
            <span>{banner?.breadcrumbLabel ?? "Meet The Team"}</span>
          </nav>
        </div>
      </section>

      {/* Meet Our Executive Team Section */}
      <section
        ref={teamSectionRef}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={
              teamSectionInView
                ? { y: 0, opacity: 1 }
                : { y: 50, opacity: 0 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
              {executive?.sectionTitle ?? "Meet Our Executive Team"}
            </h2>
          </motion.div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => {
              const isLeft = index % 2 === 0;
              const imageUrl = member.image?.asset?.url ??
                (member.name?.includes("Paiman") ? "/meettheteam/ceo.webp" : undefined);

              return (
                <motion.div
                  key={member.email ?? member.name ?? index}
                  initial={{ x: isLeft ? -100 : 100, opacity: 0 }}
                  animate={
                    teamSectionInView
                      ? { x: 0, opacity: 1 }
                      : { x: isLeft ? -100 : 100, opacity: 0 }
                  }
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    delay: isLeft ? 0.2 : 0.4,
                  }}
                  className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
                >
                  {imageUrl && <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={imageUrl}
                      alt={`${member.name ?? ""} - ${member.role ?? ""}`}
                      fill
                      className="object-cover object-top" sizes="(max-width: 767px) 100vw, 420px"
                    />
                  </div>}
                  <div className="space-y-1 p-5">
                    <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 urw-bold text-left">
                      {member.name}
                    </h3>
                    <p className="text-lg md:text-xl text-zinc-600 urw-bold text-left">
                      {member.role}
                    </p>
                    {australianTelHref(publishedAustralianPhone(member.phone)) && (
                      <p className="text-base md:text-lg text-zinc-600 text-left urw-bold">
                        <a
                          href={australianTelHref(publishedAustralianPhone(member.phone))}
                          className="break-words hover:text-zinc-800 hover:underline transition-colors"
                        >
                          {publishedAustralianPhone(member.phone)}
                        </a>
                      </p>
                    )}
                    {member.email && (
                      <p className="text-base md:text-lg text-zinc-600 text-left urw-bold">
                        <a
                          href={`mailto:${member.email}`}
                          className="break-words hover:text-zinc-800 hover:underline transition-colors"
                        >
                          {member.email}
                        </a>
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Testimonials />
      <NewsLetter />
    </>
  );
}


