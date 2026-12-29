import Image from "next/image";
import type { AboutSalesProcessSection, AboutSalesProcessStep } from "@/lib/about-page";
import RichTextRenderer from "@/components/RichTextRenderer";

const DEFAULT_SALES_PROCESS_STEPS: AboutSalesProcessStep[] = [
  {
    title: "Contact",
    description:
      "At this stage, you will be able to get in touch with us regarding any of our upcoming properties that are advertised. We have many upcoming projects that you can enquire about.",
  },
  {
    title: "Sales Agreement",
    description:
      "Once you have decided on the right property for you, the next step is to write a sales agreement with our agent (offer). We recommend your solicitor to look over the agreement before you sign any documents to ensure that you fully understand the terms and conditions of the agreement. You can then ask the agent to add any conditions or alterations that your solicitor has recommended to your offer/agreement for us to consider.",
  },
  {
    title: "Conditions Satisfied",
    description:
      "If you chose to add conditions to your agreement eg. Finance, Insurance or Due Diligence clauses. These will need to be satisfied by the agreed date in the sales agreement (offer). Once you have satisfied these conditions your solicitor will confirm the contract as unconditional with our solicitor. The agreed deposit amount in the sales agreement is now due to be paid.",
  },
  {
    title: "Settlement Day",
    description:
      "This is the day that the remaining balance of funds for the property is paid. Once we have the confirmation, our agent will release the keys to you so you can move in and enjoy your new home. This generally happens 10 working days from the code of compliance and/or title being issued. You are also entitled to do a 'pre settlement inspection' within 3 working days of settlement taking place to make sure everything is as it should be.",
  },
];

// Sales process step icon paths – from /properties/process and /properties/townhouse
const SALES_PROCESS_ICON_PATHS: Record<string, string> = {
  contact: "/properties/process/1.svg",
  agreement: "/properties/townhouse/2.svg",
  check: "/properties/townhouse/3.svg",
  settlement: "/properties/process/4.svg",
};

function SalesProcessIcon({
  name,
  stepTitle,
}: {
  name?: string;
  stepTitle?: string;
}) {
  const key = (name || "").toLowerCase();
  const path =
    SALES_PROCESS_ICON_PATHS[key] ??
    (stepTitle === "Sales Agreement"
      ? SALES_PROCESS_ICON_PATHS.agreement
      : stepTitle === "Conditions Satisfied"
        ? SALES_PROCESS_ICON_PATHS.check
        : stepTitle === "Settlement Day"
          ? SALES_PROCESS_ICON_PATHS.settlement
          : SALES_PROCESS_ICON_PATHS.contact);
  return (
    <Image
      src={path}
      alt=""
      width={96}
      height={96}
      className="w-20 h-20 md:w-24 md:h-24 object-contain text-zinc-700"
      aria-hidden
    />
  );
}

export default function AboutSalesProcess({ salesProcess }: { salesProcess?: AboutSalesProcessSection | null }) {
  const steps = salesProcess?.steps?.length ? salesProcess.steps : DEFAULT_SALES_PROCESS_STEPS;
  return (
    <section id="sales-process" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-8">
      <h2 className="mb-8 text-center text-3xl urw-bold md:text-5xl">{salesProcess?.heading ?? "Sales Process"}</h2>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={index} className="rounded-xl border border-zinc-200 p-5">
            <SalesProcessIcon name={step.icon} stepTitle={step.title} />
            <h3 className="my-4 text-xl urw-bold">{step.title}</h3>
            <RichTextRenderer content={step.description}
              paragraphClassName="text-zinc-700 leading-relaxed sentient-light" />
          </li>
        ))}
      </ol>
    </section>
  );
}
