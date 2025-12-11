import Navbar from "@/components/Navbar";
import Link from "next/link";
import { MdMarkEmailRead } from "react-icons/md";

export default function ThankYouPage() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8">
        {/* Yellow Circle with Icon */}
        <div className="w-24 h-24 md:w-28 md:h-28 bg-yellow-400 rounded-full flex items-center justify-center mb-6">
          <MdMarkEmailRead className="w-12 h-12 md:w-14 md:h-14 text-white" />
        </div>

        {/* Thank You Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl urw-bold text-black mb-4 text-center">
          Thank You
        </h1>

        {/* Message */}
        <p className="text-base md:text-lg text-black mb-8 text-center max-w-2xl mx-auto">
          Thank you for submitting your information. We will be in touch with you soon.
        </p>

        {/* Back to Home Button */}
        <Link
          href="/"
          className="px-8 py-4 md:py-5 rounded-full bg-yellow-400 text-black urw-bold uppercase tracking-wide hover:bg-[#e6b800] transition-colors"
        >
          BACK TO HOME
        </Link>
      </div>
    </>
  );
}

