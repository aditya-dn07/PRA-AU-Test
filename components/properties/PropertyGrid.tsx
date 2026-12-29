import Link from "next/link";
import PropertyImageSlot from "@/components/PropertyImageSlot";
import type { HomeProperty } from "@/lib/properties";
import { confirmedSpec, getPropertySuburb } from "@/lib/property-filters";
import { getPropertyStatusBadgeClasses, getPropertyStatusLabel } from "@/lib/property-status";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function PropertyGrid({
  properties,
  action = "Explore",
}: {
  properties: HomeProperty[];
  action?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => {
        const suburb = getPropertySuburb(property);
        const specs = [
          [confirmedSpec(property.specs?.beds), "Bed"],
          [confirmedSpec(property.specs?.baths), "Bath"],
          [confirmedSpec(property.specs?.carparks, property.zeroParkingConfirmed === true), "Carpark"],
        ];
        return (
          <article key={property._id} className="overflow-hidden rounded-lg bg-white shadow-sm">
            <Link href={`/properties/${property.slug}`} aria-label={`${action} ${property.title}`}
              className="group flex h-full flex-col focus-visible:outline-2 focus-visible:-outline-offset-2">
              <div className="relative h-64 overflow-hidden md:h-80">
                <PropertyImageSlot
                  src={getSanityImageUrl(property.mainImage)}
                  alt={property.title}
                  sizes="(max-width: 909px) 100vw, (max-width: 1023px) 50vw, 400px"
                  placeholderLabel="Photo unavailable"
                />
                <span className={`absolute bottom-4 left-4 z-10 rounded px-3 py-1 text-sm urw-bold ${getPropertyStatusBadgeClasses(property.status)}`}>
                  {getPropertyStatusLabel(property.status)}
                </span>
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center bg-black/20 opacity-0 motion-safe:transition-opacity group-focus-visible:opacity-100 group-hover:opacity-100">
                  <span className="grid size-24 place-items-center rounded-full bg-[#ffcb05] px-2 text-center text-xs uppercase tracking-wider text-black urw-bold">
                    {action}
                  </span>
                </span>
              </div>
              <div className="flex flex-1 flex-col items-center p-6 text-center">
                <h3 className="mb-4 text-3xl text-zinc-700 urw-bold">{property.title}</h3>
                {suburb && !property.title.toLowerCase().includes(suburb.toLowerCase()) && (
                  <p className="mb-4 text-zinc-600">{suburb}</p>
                )}
                {specs.some(([value]) => value) && (
                  <div className="mt-auto flex flex-wrap justify-center gap-x-4 gap-y-1 rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700 urw-bold">
                    {specs.map(([value, label]) => value && <span key={label}>{label} <strong>{value}</strong></span>)}
                  </div>
                )}
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
