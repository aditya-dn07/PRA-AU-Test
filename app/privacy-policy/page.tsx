"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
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
            <span>Privacy Policy</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-NZ', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                PRA Developments (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and interact with our services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Information We Collect
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                We may collect information about you in a variety of ways. The information we may collect includes:
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-zinc-700 urw-bold mb-2">
                    Personal Information
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                    When you contact us, inquire about properties, or use our services, we may collect personal information such as your name, email address, phone number, postal address, and any other information you voluntarily provide to us.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-zinc-700 urw-bold mb-2">
                    Automatically Collected Information
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                    When you visit our website, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                How We Use Your Information
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside">
                <li>To provide, maintain, and improve our services</li>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To send you information about properties and services that may interest you</li>
                <li>To communicate with you about updates, changes, or new offerings</li>
                <li>To analyze and improve our website and user experience</li>
                <li>To comply with legal obligations and enforce our terms and conditions</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Information Sharing and Disclosure
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
              </p>
              <ul className="space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside">
                <li><strong>Service Providers:</strong> We may share information with third-party service providers who perform services on our behalf, such as website hosting, data analysis, and email services.</li>
                <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities.</li>
                <li><strong>Business Transfers:</strong> If we are involved in a merger, acquisition, or asset sale, your information may be transferred as part of that transaction.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Cookies and Tracking Technologies
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                We may use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Data Security
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Your Rights
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                Under the Privacy Act 2020 (New Zealand), you have certain rights regarding your personal information, including:
              </p>
              <ul className="space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside">
                <li>The right to access your personal information</li>
                <li>The right to request correction of inaccurate or incomplete information</li>
                <li>The right to request deletion of your personal information</li>
                <li>The right to object to processing of your personal information</li>
                <li>The right to withdraw consent at any time</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Children&apos;s Privacy
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                Our website is not intended for children under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Changes to This Privacy Policy
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date. You are advised to review this Privacy Policy periodically for any changes.
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Contact Us
              </h2>
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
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

