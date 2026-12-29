"use client";

import { motion } from "framer-motion";

interface Property {
  id: number;
  title: string;
  CityLinksAndTransportation?: Array<{ name: string; distance_km?: number }>;
  Shopping?: Array<{ name: string; distance_km?: number }>;
  Restaurants?: Array<{ name: string; distance_km?: number }>;
  Landmarks?: Array<{ name: string; distance_km?: number }>;
  RecreationalActivities?: Array<{ name: string; distance_km?: number }>;
  distancesCardImages?: {
    restaurants?: string;
    shopping?: string;
    landmarks?: string;
    recreation?: string;
    transportation?: string;
  };
}

interface DistancesProps {
  property: Property;
  mappedDistances?: boolean;
}

export default function Distances({ property, mappedDistances = false }: DistancesProps) {
  // Check if property has any distance-related data
  const hasDistanceData =
    property.Restaurants?.length ||
    property.Shopping?.length ||
    property.Landmarks?.length ||
    property.RecreationalActivities?.length ||
    property.CityLinksAndTransportation?.length;

  // If no distance data exists, don't render the component
  if (!hasDistanceData) {
    return null;
  }

  // Group entries by category – use Sanity image when set, else fallback
  const categoryCards = [
    {
      id: "restaurants",
      title: "Restaurants",
      image:
        property.distancesCardImages?.restaurants ||
        "/properties/distances/1.webp",
      entries:
        property.Restaurants?.map(
          (item) => item.distance_km != null ? `${item.name} - ${item.distance_km} km` : item.name
        ) || [],
    },
    {
      id: "shopping",
      title: "Shopping",
      image:
        property.distancesCardImages?.shopping ||
        "/properties/distances/2.webp",
      entries:
        property.Shopping?.map(
          (item) => item.distance_km != null ? `${item.name} - ${item.distance_km} km` : item.name
        ) || [],
    },
    {
      id: "landmarks",
      title: "Landmarks",
      image:
        property.distancesCardImages?.landmarks ||
        "/properties/distances/3.webp",
      entries:
        property.Landmarks?.map(
          (item) => item.distance_km != null ? `${item.name} - ${item.distance_km} km` : item.name
        ) || [],
    },
    {
      id: "recreation",
      title: "Recreation",
      image:
        property.distancesCardImages?.recreation ||
        "/properties/distances/4.webp",
      entries:
        property.RecreationalActivities?.map(
          (item) => item.distance_km != null ? `${item.name} - ${item.distance_km} km` : item.name
        ) || [],
    },
    {
      id: "transportation",
      title: "Transportation",
      image:
        property.distancesCardImages?.transportation ||
        "/properties/distances/5.webp",
      entries:
        property.CityLinksAndTransportation?.map(
          (item) => item.distance_km != null ? `${item.name} - ${item.distance_km} km` : item.name
        ) || [],
    },
  ].filter(({ entries }) => entries.length > 0);

  if (mappedDistances) {
    return (
      <section aria-labelledby="nearby-places" className="bg-gray-50 px-4 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 id="nearby-places" className="mb-2 text-2xl urw-bold">Nearby Places</h2>
          <p className="mb-5 text-sm text-zinc-700">Approximate straight-line distances from the mapped project site.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryCards.map(({ id, title, entries }) => (
              <div key={id} className="rounded-xl border border-zinc-200 bg-white p-5">
                <h3 className="mb-2 text-lg urw-bold">{title}</h3>
                <ul className="list-disc pl-5">{entries.map((entry) => <li key={entry}>{entry}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-zinc-600">
            Incorporates G-NAF © <a className="underline" href="https://geoscape.com.au/legal/data-copyright-and-disclaimer/">Geoscape Australia</a>, licensed by the Commonwealth of Australia under the{" "}
            <a className="underline" href="https://data.gov.au/data/dataset/geocoded-national-address-file-g-naf/resource/09f74802-08b1-4214-a6ea-3591b2753d30">Open G-NAF End User Licence Agreement</a>. Bus stop data from the{" "}
            <a className="underline" href="https://catalogue.data.wa.gov.au/dataset/public-transport-authority-stops-bus-stops">WA Public Transport Authority</a>.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        {/* <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-4">
            Nearby Destinations
          </h2>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            Discover what&apos;s within easy reach of your new home
          </p>
        </motion.div> */}

        {/* Cards Grid - 2 Columns */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {categoryCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative h-96 w-full rounded-2xl shadow-xl overflow-hidden cursor-pointer group"
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
              >
                {/* Card Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${card.image})`,
                  }}
                >
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 transition-all duration-300" />
                </div>

                {/* Card Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 urw-bold">
                    {card.title}
                  </h3>
                  <ul className="space-y-2 list-disc list-inside">
                    {card.entries.map((entry, entryIndex) => (
                      <li
                        key={entryIndex}
                        className="text-lg opacity-90 sentient-light"
                      >
                        {entry}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/20 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
