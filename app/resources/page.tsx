"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/resources/banner-bg.webp')"
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            Resources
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
            <span>Resources</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {/* How We Build Card */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100 h-[400px] flex flex-col items-center justify-center relative bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/resources/howwebuild.webp')"}}>
              <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
              <h3 className="text-4xl md:text-6xl font-bold text-white urw-bold mb-8 text-center relative z-10">
                How We Build
              </h3>
              <Link 
                href="/how-we-build"
                className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors urw-bold text-sm tracking-wide uppercase relative z-10"
              >
                Know More
              </Link>
            </div>

            {/* Sell Your Land Card */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100 h-[400px] flex flex-col items-center justify-center relative bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/resources/sellyourland.webp')"}}>
              <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
              <h3 className="text-4xl md:text-6xl font-bold text-white urw-bold mb-8 text-center relative z-10">
                Sell Your Land
              </h3>
              <Link 
                href="/sell-your-land"
                className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors urw-bold text-sm tracking-wide uppercase relative z-10"
              >
                Know More
              </Link>
            </div>

            {/* Work With Us Card */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100 h-[400px] flex flex-col items-center justify-center relative bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/resources/workwithus.webp')"}}>
              <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
              <h3 className="text-4xl md:text-6xl font-bold text-white urw-bold mb-8 text-center relative z-10">
                Work With Us
              </h3>
              <Link 
                href="/work-with-us"
                className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors urw-bold text-sm tracking-wide uppercase relative z-10"
              >
                Know More
              </Link>
            </div>

            {/* Blogs Card */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100 h-[400px] flex flex-col items-center justify-center relative bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/resources/blogs.webp')"}}>
              <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
              <h3 className="text-4xl md:text-6xl font-bold text-white urw-bold mb-8 text-center relative z-10">
                Blogs
              </h3>
              <Link 
                href="/blogs"
                className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors urw-bold text-sm tracking-wide uppercase relative z-10"
              >
                Know More
              </Link>
            </div>

            {/* 3D Walkthroughs Card */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100 h-[400px] flex flex-col items-center justify-center relative bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/resources/3dwalkthrough.webp')"}}>
              <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
              <h3 className="text-4xl md:text-6xl font-bold text-white urw-bold mb-8 text-center relative z-10">
                3D Walkthroughs
              </h3>
              <div className="flex gap-4 relative z-10">
                <Link 
                  href="https://my.matterport.com/show/?m=yVPBMRAT1pq" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors urw-bold text-sm tracking-wide uppercase"
                >
                  2 Bed Unit
                </Link>
                <Link 
                  href="https://my.matterport.com/show/?m=anh1aChEsKx" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors urw-bold text-sm tracking-wide uppercase"
                >
                  3 Bed Unit
                </Link>
              </div>
            </div>

            {/* Media Card */}
            <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100 h-[400px] flex flex-col items-center justify-center relative bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/resources/media.webp')"}}>
              <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
              <h3 className="text-4xl md:text-6xl font-bold text-white urw-bold mb-8 text-center relative z-10">
                Media
              </h3>
              <Link 
                href="/media"
                className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors urw-bold text-sm tracking-wide uppercase relative z-10"
              >
                Know More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
