"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function LegalPage() {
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
            Legal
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
            <span>Legal</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-6">
                Legal Information
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                This page contains important legal information regarding the use of this website and our services. Please read the following terms carefully.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Terms and Conditions
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                PRA Developments reserves the right to modify these terms at any time. Your continued use of the website after any such changes constitutes your acceptance of the new terms.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Intellectual Property
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, and software, is the property of PRA Developments or its content suppliers and is protected by New Zealand and international copyright laws.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website without prior written consent from PRA Developments.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Disclaimer
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                The information on this website is provided on an &quot;as is&quot; basis. To the fullest extent permitted by law, PRA Developments:
              </p>
              <ul className="space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside mb-4">
                <li>Excludes all representations and warranties relating to this website and its contents</li>
                <li>Excludes all liability for damages arising out of or in connection with your use of this website</li>
                <li>Does not guarantee that the website will be available at all times or error-free</li>
              </ul>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                Property information, images, and specifications are subject to change without notice. All dimensions, measurements, and descriptions are approximate and provided for guidance purposes only.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Limitation of Liability
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                PRA Developments shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the website or services.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Governing Law
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                These terms and conditions are governed by and construed in accordance with the laws of New Zealand. Any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts of New Zealand.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4">
                Contact Information
              </h3>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                If you have any questions about these legal terms, please contact us:
              </p>
              <ul className="space-y-2 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                <li>
                  <strong>PRA Developments</strong>
                </li>
                <li>Christchurch, New Zealand</li>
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
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

