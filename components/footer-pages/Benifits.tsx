import Image from "next/image";

const Benefits = () => {
  const benefits = [
    {
      icon: "/footer/icons/1.svg",
      title: "Price Advantage",
      description:
        "Off the Plan Houses for Sale in Christchurch often come with a price advantage as the price is offered at a lower rate during the planning stage. As the property market generally appreciates over time, buying off the plan can lead to potential capital gains by the time of completion.",
    },
    {
      icon: "/footer/icons/2.svg",
      title: "Tailored Customisations",
      description:
        "With PRA Developments, Off the Plan Properties for Sale in Christchurch gives buyers the advantage of customising various elements of the property, such as the layout, finishes, and fixtures, to suit their specific preferences and lifestyle needs. This allows buyers to have a more unique living space that truly aligns with their vision.",
    },
    {
      icon: "/footer/icons/3.svg",
      title: "Extended Duration Time",
      description:
        "Buying Off the Plan Townhouses for Sale in Christchurch provides buyers with a longer settlement period giving them more time to organise their finances, arrange mortgage approvals, and plan for the property's settlement. For buyers that require additional time for financial preparation, this extended time period can be very beneficial.",
    },
    {
      icon: "/footer/icons/4.svg",
      title: "Preferred Selection",
      description:
        "With Off the Plan Houses for Sale in Christchurch, PRA Developments gives you the opportunity to select your desired property within the development, including choosing the best location, preferred floor plans, and desirable views. This first choice selection allows you to secure your preferred unit within the development before it is made available to the broader market.",
    },
    {
      icon: "/footer/icons/5.svg",
      title: "Tax Benefits and Incentives",
      description:
        "Purchasing Off the Plan Properties for Sale in Christchurch provides various incentives and support for buyers investing, by the government. These incentives can include initiatives such as grants, rebates, or tax concessions, making the purchase a more financially sound decision.",
    },
    {
      icon: "/footer/icons/6.svg",
      title: "Low Maintenance and Warranty",
      description:
        "Since Off the Plan Townhouses for Sale in Christchurch are newly constructed, they require less maintenance in the initial years, reducing ongoing repair and upkeep costs. Additionally, most new builds come with a warranty, providing assurance to buyers regarding the quality of construction and any potential structural issues that may arise after purchase.",
    },
  ];

  return (
    <section className="py-16 px-4 bg-[#f6f1ea]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl text-zinc-700 text-center mb-12 urw-bold">
          Benefits of Purchasing Off the Plan Townhouses for Sale in Christchurch
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  <Image
                    src={benefit.icon}
                    alt={`${benefit.title} icon`}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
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

export default Benefits;
