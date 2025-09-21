import Image from "next/image";

const BenefitsInvestment = () => {
  const benefits = [
    {
      icon: "inline",
      title: "Kiwi Owned",
      description:
        "As a proudly Kiwi-owned business, we specialise in Investment Properties for Sale in Christchurch, focussing on contemporary designs and sustainability, ensuring you find the perfect property.",
    },
    {
      icon: "/footer/icons2/2.svg",
      title: "Modern Design",
      description:
        "Our Christchurch Investment Property offers modern designs, with innovative layouts and sleek finishes, creating appealing spaces, making these properties perfect for contemporary living and investment.",
    },
    {
      icon: "/footer/icons2/3.svg",
      title: "Unparalleled Quality",
      description:
        "With premium fixtures, durable construction, and thorough attention to detail, our Investment Properties in Christchurch feature high-quality finishes, promising lasting value.",
    },
    {
      icon: "/footer/icons2/4.svg",
      title: "Expertise",
      description:
        "Our skilled team combines local market knowledge with advanced construction techniques, delivering exceptional properties that enhance value and attract discerning investors.",
    },
    {
      icon: "/footer/icons2/5.svg",
      title: "Curated Assistance",
      description:
        "Your satisfaction is our top priority. That’s why we provide tailored support throughout every stage. From initial consultation to project completion, we ensure your vision comes to life.",
    },
    {
      icon: "/footer/icons2/6.svg",
      title: "Competitive Prices",
      description:
        "Our Investment Properties for Sale in Christchurch offer exceptional value, with competitively priced, prime location homes, designed for low-maintenance living and uncompromised quality.",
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

export default BenefitsInvestment;
