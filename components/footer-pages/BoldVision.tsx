interface BoldVisionProps {
  heading: string;
  text: string;
}

const BoldVision = ({ heading, text }: BoldVisionProps) => {
  return (
    <div className="bg-[#303030] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Side - A BOLD VISION */}
          <div className="lg:col-span-3">
            <div className="text-white">
              <h2 className="text-sm uppercase tracking-[0.2em] urw-bold">
                A BOLD VISION
              </h2>
              <div className="w-16 h-1 bg-yellow-400 mt-4"></div>
            </div>
          </div>

          {/* Right Side - Dynamic Content */}
          <div className="lg:col-span-9">
            <div className="text-white">
              {/* Main Heading */}
              <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold leading-tight mb-8 urw-bold">
                {heading}
              </h1>
              
              {/* Separator Line */}
              <div className="w-full h-px bg-white mb-8"></div>
              
              {/* Body Text */}
              <p className="text-lg md:text-[22px] leading-relaxed text-white sentient-light">
                {text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoldVision;
