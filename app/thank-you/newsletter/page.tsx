import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function NewsletterThankYouPage() {
  return (
    <>
      <Navbar />

      <section className="relative h-[40vh] w-full bg-cover bg-center bg-no-repeat bg-gray-900">
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center mb-4">
            You&apos;re Subscribed
          </h1>
          <p className="max-w-2xl text-center text-base md:text-lg text-gray-100 sentient-light">
            Thank you for subscribing to our newsletter. You&apos;ll now receive
            updates about new developments, properties, and news from PRA
            Developments.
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


