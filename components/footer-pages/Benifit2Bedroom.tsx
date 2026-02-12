import Image from "next/image";

const Benefits2Bedroom = () => {
  const benefits = [
    {
      icon: "inline",
      title: "Australian Owned",
      description:
        "Situated in Perth, our proudly Australian-owned business features stunning 2 Bedroom Properties for Sale in Perth. Experience local craftsmanship, modern design, and unparalleled service as you find your perfect Perth home.",
    },
    {
      icon: "/footer/icons2/2.svg",
      title: "Modern Design",
      description:
        "Discover the allure of modern 2-Bedroom Property for Sale in Perth, featuring sleek designs, open-plan living spaces, and high-end finishes. Perfect for urban living with convenience and style.",
    },
    {
      icon: "/footer/icons2/3.svg",
      title: "Unparalleled Quality",
      description:
        "Experience unparalleled quality in this stunning 2-Bedroom Houses for Sale in Perth. Featuring modern finishes, spacious interiors, and a prime location, it’s the perfect blend of luxury and convenience.",
    },
    {
      icon: "/footer/icons2/4.svg",
      title: "Expertise",
      description:
        "Our team specialises in offering 2 Bedroom Townhouses for Sale in Perth are designed with precision and attention to detail. Each property features modern amenities, spacious layouts, and prime locations, ensuring a comfortable and convenient lifestyle.",
    },
    {
      icon: "/footer/icons2/5.svg",
      title: "Curated Assistance",
      description:
        "Our expert team provides personalised guidance for finding the perfect 2 Bedroom Properties for Sale in Perth, ensuring you discover homes that meet your needs and preferences in this vibrant city.",
    },
    {
      icon: "/footer/icons2/6.svg",
      title: "Competitive Prices",
      description:
        "Discover exceptional value with our 2 Bedroom Property for Sale in Perth, offering remarkable affordability and unparalleled quality. Secure your ideal home today, enjoying both excellent features and great investment potential.",
    },
  ];

  return (
    <section className="py-16 px-4 bg-[#f6f1ea]">
      <div className="max-w-7xl mx-auto">
      <h2 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold text-center">
        Our Strengths & Commitments
      </h2>
      <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto" />
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight text-center mb-12 mt-12">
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
                      className="w-12 h-12 text-zinc-700"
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
              
              <h3 className="text-xl font-semibold text-zinc-800 mb-3 urw-bold">
                {benefit.title}
              </h3>
              
              <p className="text-lg text-zinc-700 leading-relaxed sentient-light">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits2Bedroom;
