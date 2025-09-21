import Image from "next/image";

const BenefitsNewBuild = () => {
  const benefits = [
    {
      icon: "inline",
      title: "Kiwi Owned",
      description:
        "We take pride in being Kiwi-owned, blending tradition with contemporary design, offering ultimate comfort with our premium New Build Homes for Sale in Christchurch.",
    },
    {
      icon: "/footer/icons2/2.svg",
      title: "Modern Design",
      description:
        "Our Christchurch New Build Homes for Sale combine innovative designs with stylish, efficient and low maintenance living spaces, perfect for a contemporary lifestyle.",
    },
    {
      icon: "/footer/icons2/3.svg",
      title: "Unparalleled Quality",
      description:
        "Every detail of our homes reflects exceptional quality. By sourcing the finest materials and incorporating high-quality finishes, we create premium living spaces tailored to your ideal lifestyle.",
    },
    {
      icon: "/footer/icons2/4.svg",
      title: "Expertise",
      description:
        "We offer unparalleled expertise in Christchurch New Builds for Sale. Our team brings deep market insight and a proven track record of creating quality homes.",
    },
    {
      icon: "/footer/icons2/5.svg",
      title: "Curated Assistance",
      description:
        "Your satisfaction is our top priority. That’s why we provide personalised support from consultation to project completion, ensuring your vision becomes a reality.",
    },
    {
      icon: "/footer/icons2/6.svg",
      title: "Competitive Prices",
      description:
        "Buy our New Build Homes in Christchurch and enjoy exceptional value. Enhance your lifestyle with competitive prices in prime locations, without compromising on the quality.",
    },
  ];

  return (
    <section className="py-16 px-4 bg-[#f6f1ea]">
      <div className="max-w-7xl mx-auto">
      <h2 className="text-sm text-center uppercase tracking-[0.2em] urw-bold">
        Our Strengths & Commitments
      </h2>
      <div className="w-16 mx-auto h-1 bg-yellow-400 mt-2"></div>
        <h2 className="text-4xl md:text-6xl text-zinc-700 text-center mb-12 urw-bold mt-12">
          What Sets Us Apart
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  {benefit.icon === "inline" ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-12 h-12 text-gray-700"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                  ) : (
                    <Image
                      src={benefit.icon}
                      alt={`${benefit.title} icon`}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3 urw-bold">
                {benefit.title}
              </h3>
              
              <p className="text-lg text-gray-700 leading-relaxed sentient-light">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsNewBuild;
