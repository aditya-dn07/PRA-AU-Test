import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function SellYourLandThankYouPage() {
  return (
    <>
      <Navbar />

      <section className="relative h-[40vh] w-full bg-cover bg-center bg-no-repeat bg-gray-900">
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center mb-4">
            Thank You for Your Enquiry
          </h1>
          <p className="max-w-2xl text-center text-base md:text-lg text-gray-100 sentient-light">
            We&apos;ve received your details about selling your land. Our team
            will review your submission and get in touch to discuss the next
            steps.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center px-8 py-3 rounded-full bg-yellow-400 text-zinc-900 urw-bold tracking-[0.15em] text-xs md:text-sm uppercase hover:bg-[#e6b800] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}


