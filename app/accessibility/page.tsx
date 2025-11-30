"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AccessibilityPage() {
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
            Accessibility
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
            <span>Accessibility</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-6">
                Our Commitment to Accessibility
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                PRA Developments is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards to achieve these goals.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Accessibility Standards
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                We aim to conform to Level AA of the Web Content Accessibility Guidelines (WCAG) 2.1. These guidelines explain how to make web content more accessible for people with disabilities and user-friendly for everyone.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                The guidelines have three levels of accessibility (A, AA, and AAA). We&apos;ve chosen Level AA as the target for our website.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Measures We&apos;ve Taken
              </h3>
              <ul className="space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside">
                <li>Ensuring our website is keyboard navigable</li>
                <li>Providing alternative text for images</li>
                <li>Maintaining sufficient color contrast ratios</li>
                <li>Ensuring text is readable and resizable</li>
                <li>Providing clear and consistent navigation</li>
                <li>Making forms accessible to screen readers</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Ongoing Efforts
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                We are actively working to increase the accessibility and usability of our website. We regularly review our site and make improvements to ensure we meet accessibility standards. Our team is dedicated to providing an inclusive experience for all users.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Feedback
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers, please let us know:
              </p>
              <ul className="space-y-2 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                <li>
                  <strong>Phone:</strong>{" "}
                  <a href="tel:+64272696357" className="underline hover:text-yellow-400">
                    +64 27 269 6357
                  </a>{" "}
                  or{" "}
                  <a href="tel:+64272470511" className="underline hover:text-yellow-400">
                    +64 27 247 0511
                  </a>
                </li>
                <li>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:paiman@pradevelopments.co.nz" className="underline hover:text-yellow-400">
                    paiman@pradevelopments.co.nz
                  </a>{" "}
                  or{" "}
                  <a href="mailto:arman@pradevelopments.co.nz" className="underline hover:text-yellow-400">
                    arman@pradevelopments.co.nz
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Physical Accessibility
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                In addition to our digital accessibility commitment, PRA Developments is dedicated to ensuring that our physical properties and developments meet or exceed accessibility standards. We design our homes and developments with universal design principles in mind, creating spaces that are accessible and usable by people of all abilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

