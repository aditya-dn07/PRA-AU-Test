import React from "react";
import Image from "next/image";

const Process = () => {
  const processSteps = [
    {
      id: 1,
      title: "Initial Contact",
      description:
        "Connect with us or one of our agents to discuss your property needs and learn more about your selected property. Besides our advertised properties and those being built, we also have some exciting new projects in the pipeline. These upcoming developments are still in the planning and consent phase and are not yet public, offering you the opportunity to explore unique options early.",
      icon: "/properties/process/1.svg",
      iconType: "image",
    },
    {
      id: 2,
      title: "Sales Agreement",
      description:
        "Once you've found the ideal property, the following step is to create a sales agreement with our agent. It's wise to have your solicitor examine the agreement prior to signing any documents, ensuring you are fully aware of the terms and conditions. Afterwards, you can request the agent to add any suggested conditions or changes from your solicitor to your offer for our evaluation.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="0.5" stroke="currentColor" class="size-16">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
      </svg>`,
      iconType: "svg",
    },
    {
      id: 3,
      title: "Condition Fulfilment",
      description:
        "In the event that you choose to add conditions to your agreement, such as Finance, Insurance, or Due Diligence clauses, it's crucial that these are satisfied by the date set in the sales agreement. After fulfilling these requirements, your solicitor will inform our solicitor that the contract is unconditional. Consequently, the deposit amount stated in the sales agreement will then be due for payment.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="0.5" stroke="currentColor" class="size-16">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
      </svg>`,
      iconType: "svg",
    },
    {
      id: 4,
      title: "Final Settlement",
      description:
        "This is the day when you will settle the remaining balance for your property. After we confirm that the payment has been made, our agent will provide you with the keys, so you can officially move in and make it your own. Usually, this takes place about 10 working days after the code of compliance and/or title is issued. Additionally, you have the right to conduct a 'pre-settlement inspection' within 3 working days of the settlement to ensure everything is in order.",
      icon: "/properties/process/4.svg",
      iconType: "image",
    },
  ];

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <h2 className="text-4xl md:text-6xl font-bold text-zinc-800 text-center mb-16 urw-bold">
          Our Streamlined Sales Process
        </h2>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-r border-gray-300">
          {processSteps.map((step, index) => {
            const isLastInRow4Col = (index + 1) % 4 === 0; // Last column in 4-column layout (4th, 8th, etc.)
            const isLastInRow2Col = (index + 1) % 2 === 0; // Last column in 2-column layout (2nd, 4th, etc.)

            return (
              <div
                key={step.id}
                className={`flex flex-col items-center text-center p-6 md:p-8 ${
                  !isLastInRow2Col ? "md:border-r border-gray-300" : ""
                } ${!isLastInRow4Col ? "lg:border-r border-gray-300" : ""}`}
              >
                {/* Icon */}
                <div className="mb-6 flex justify-center">
                  {step.iconType === "image" ? (
                    <Image
                      src={step.icon}
                      alt={`${step.title} icon`}
                      width={64}
                      height={64}
                      className="w-16 h-16"
                    />
                  ) : (
                    <div
                      className="w-16 h-16 flex items-center justify-center"
                      dangerouslySetInnerHTML={{ __html: step.icon }}
                    />
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-700 text-md md:text-lg leading-relaxed text-center sentient-light">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Process;
