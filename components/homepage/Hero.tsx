import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[700px] md:min-h-screen flex flex-col overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/homepage/hero.webp"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Logo */}
      <div className="relative z-10 flex justify-center pt-8">
        <Image
          src="/main-logo.png"
          alt="PRA Developments Logo"
          width={120}
          height={60}
          className="h-16 w-auto"
        />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 mt-8">
        <div className="border-t border-b border-white/30">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Hamburger Menu */}
              <div className="flex items-center">
                <button className="text-white hover:text-gray-300 transition-colors">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>

              {/* Page Links */}
              <div className="hidden md:flex text-xs items-center uppercase space-x-14">
                <a href="#" className="group relative overflow-hidden text-white urw-bold tracking-widest">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Home
                  </span>
                  <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                    Home
                  </span>
                </a>
                <a href="#" className="group relative overflow-hidden text-white urw-bold tracking-widest">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    About Us
                  </span>
                  <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                    About Us
                  </span>
                </a>
                <Link href="/properties" className="group relative overflow-hidden text-white urw-bold tracking-widest">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Properties
                  </span>
                  <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                    Properties
                  </span>
                </Link>
                <Link href="/portfolio" className="group relative overflow-hidden text-white urw-bold tracking-widest">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Portfolio
                  </span>
                  <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                    Portfolio
                  </span>
                </Link>
                <Link href="/work-with-us" className="group relative overflow-hidden text-white urw-bold tracking-widest">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Work With Us
                  </span>
                  <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                    Work With Us
                  </span>
                </Link>
                <a href="#" className="group relative overflow-hidden text-white urw-bold tracking-widest">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                    Resources
                  </span>
                  <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                    Resources
                  </span>
                </a>
              </div>

              {/* Call Us Button */}
              <div className="flex items-center">
                <button className="bg-white text-black px-6 py-4 uppercase rounded-full font-semibold text-xs hover:bg-yellow-400 transition-colors urw-bold tracking-[0.2em] group flex items-center gap-2">
                  <span>Call Us</span>
                  <div className="relative overflow-hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-black group-hover:text-white transition-all duration-300 group-hover:-translate-x-full">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-white absolute inset-0 transition-all duration-300 translate-x-full group-hover:translate-x-0">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center text-center text-white px-4 max-w-4xl mx-auto">
        <div>
          <h1 className="text-5xl md:text-9xl font-bold mt-6 urw-bold">
            A New Standard of Living{" "}
            <button className="relative overflow-hidden rounded-full mt-8 md:mt-0 px-14 py-8 hover:scale-105 transition-all duration-300 urw-bold text-2xl md:text-4xl text-white border-2 border-white">
              {/* YouTube Video Background */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/avOLvTqsERY?autoplay=1&mute=1&loop=1&playlist=avOLvTqsERY&controls=0&showinfo=0&rel=0&iv_load_policy=3&fs=0&modestbranding=1"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[250%] h-[250%]"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  style={{ pointerEvents: 'none' }}
                />
              </div>
              {/* Dark overlay for text readability */}
              <div className="absolute inset-0 bg-black/40 z-10"></div>
              {/* Button text */}
              <span className="relative z-20" style={{ fontSize: '1.5rem' }}>Explore Now</span>
            </button>
          </h1>
        </div>
      </div>
    </section>
  );
}
