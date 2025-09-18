import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/main-logo-black.png"
                alt="PRA Developments Logo"
                width={400}
                height={400}
                className="h-14 w-auto"
              />
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                HOME
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                HOME
              </span>
            </Link>
            <Link href="/about" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                ABOUT US
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                ABOUT US
              </span>
            </Link>
            <Link href="/properties" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                PROPERTIES
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                PROPERTIES
              </span>
            </Link>
            <Link href="/portfolio" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                PORTFOLIO
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                PORTFOLIO
              </span>
            </Link>
            <Link href="/work-with-us" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                WORK WITH US
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                WORK WITH US
              </span>
            </Link>
            <Link href="/resources" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                RESOURCES
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                RESOURCES
              </span>
            </Link>
          </div>

          {/* Right Side - Call Us Button and Hamburger */}
          <div className="flex items-center space-x-4">
            {/* Call Us Button */}
            <button className="hidden bg-yellow-400 text-black px-6 py-3 rounded-full text-xs uppercase transition-colors duration-200 md:flex items-center space-x-2 group tracking-[0.2em]">
              <span>CALL US</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-black group-hover:text-white transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-0 group-hover:animate-[slideIn_0.3s_ease-in-out_0.3s_forwards]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>

            {/* Hamburger Menu */}
            <button className="text-black hover:text-gray-600 transition-colors">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
