"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getCostValueInterestSection, type CostValueInterestSectionData } from "@/lib/cost-value-interest-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { formatPropertyPrice } from "@/lib/property-filters";

export default function CostValueInterest({ initialData }: {
  initialData?: CostValueInterestSectionData | null;
} = {}) {
  const [data, setData] = useState(initialData ?? null);
  useEffect(() => {
    if (initialData !== undefined) return;
    getCostValueInterestSection().then(setData);
  }, [initialData]);

  const sourceDetails = data?.sourceDetails?.trim();
  const rawPrice = data?.averagePropertyPrice?.trim() || "909000";
  const price = Number(rawPrice.replace(/(?:AUD|A\$|\$|,|\s)/gi, ""));
  const figures = [
    ["Average Property", "Price", Number.isFinite(price) && price > 0 ? formatPropertyPrice(price) : rawPrice],
    ["Annual Value", "Growth", data?.annualValueGrowth?.trim() || "4.9%"],
    ["Current Mortgage", "Rates", data?.currentMortgageRates?.trim() || "6.5%"],
  ];

  return (
    <section id="market-figures" aria-labelledby="market-figures-heading"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-zinc-900 text-white">
      <Image src={getSanityImageUrl(data?.backgroundImage) || "/homepage/cost-value-interest.webp"}
        alt="" fill sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative flex w-full flex-1 flex-col gap-10 px-6 pt-10 pb-8 sm:px-8 lg:gap-0 lg:px-10">
        <h2 id="market-figures-heading" className="text-[clamp(3.5rem,9vw,8rem)] leading-none urw-bold">
          <span className="block">Cost.</span>{" "}
          <span className="block">Value.</span>{" "}
          <span className="block">Interest.</span>
        </h2>
        <div className="mt-auto grid gap-6 lg:grid-cols-[55%_45%] lg:items-end lg:gap-0">
          <dl className="grid min-w-0 gap-5 sm:grid-cols-3 lg:col-start-2 lg:row-start-1 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-0">
            {figures.map(([label, suffix, figure]) => (
              <div key={label} className="flex min-w-0 flex-col-reverse justify-between gap-1 border-l border-white/60 pl-4 lg:min-h-[clamp(12rem,34svh,16rem)] lg:pl-[clamp(1rem,2vw,2rem)]">
                <dt className="leading-tight xl:text-lg">
                  {label}{" "}<span className="lg:block">{suffix}</span>
                </dt>
                <dd className="text-3xl leading-none urw-bold lg:text-[clamp(1.75rem,3.25vw,3.25rem)]">{figure}</dd>
              </div>
            ))}
          </dl>
          {sourceDetails && (
            <p className="max-w-prose text-sm lg:col-start-1 lg:row-start-1 lg:pr-10">{sourceDetails}</p>
          )}
        </div>
      </div>
    </section>
  );
}
