import Link from "next/link";
import PropertyImageSlot from "@/components/PropertyImageSlot";
import type { HomeProperty, Property } from "@/lib/properties";
import { getPropertyStatusBadgeClasses, getPropertyStatusLabel } from "@/lib/property-status";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { FeaturedPropertiesSectionData } from "@/lib/featured-properties-section";

const permanPhotos = "/wth/prop/5 Perman Place - PRA Development_files";
const photoSuffix = "-qx86spcizkibsvcjyqfjt3ciy35tf6yqrvkq8no468.webp";
const rooms = [
  { title: "Living Rooms", file: "Interior_Living_Unit4-A-1", description: "The living room at 5 Perman Place, Kewdale, opens onto the adjoining dining area." },
  { title: "Bedrooms", file: "Interior_MasterBederoom_Unit2-1", description: "The main bedroom at 5 Perman Place, Kewdale." },
  { title: "Kitchens", file: "Interior_Kitchen_Unit4-A-1", description: "The kitchen at 5 Perman Place, Kewdale, with a wide worktop and cabinetry." },
  { title: "Bathrooms", file: "Interior_ToiletBath_Unit2-1", description: "A tiled bathroom at 5 Perman Place, Kewdale." },
];

export function InteriorShowcase({ settings }: { settings: FeaturedPropertiesSectionData | null }) {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-8 md:space-y-20">
      {rooms.map((room, index) => {
        const configured = settings?.interiors?.find((item) => item.room === room.title);
        if (configured?.enabled === false) return null;
        const src = getSanityImageUrl(configured?.image);
        const description = src ? configured?.description : room.description;

        return (
          <section key={room.title} className="grid items-center gap-5 md:grid-cols-2 md:gap-12">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[3/2] ${index % 2 ? "md:order-2" : ""}`}>
              <PropertyImageSlot src={src || `${permanPhotos}/${room.file}${photoSuffix}`}
                alt={configured?.alt || room.title}
                sizes="(max-width: 767px) 100vw, 610px"
                imageClassName="object-cover object-center" />
            </div>
            <div className={index % 2 ? "md:order-1" : undefined}>
              <h2 className="text-3xl urw-bold md:text-5xl">{room.title}</h2>
              {description && <p className="mt-3 text-lg text-zinc-700">{description}</p>}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function FeaturedAustralianProperty({ listing, details, description }: {
  listing: HomeProperty;
  details: Property;
  description?: string;
}) {
  const gallery = [...new Set(details.images?.filter((image) => image !== details.image))].slice(0, 3);
  return (
    <section className="bg-zinc-50">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[3/2]">
            <PropertyImageSlot src={details.image} alt={listing.title}
              sizes="(max-width: 1023px) 100vw, 720px" />
          </div>
          {gallery.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {gallery.map((image, index) => (
                <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <PropertyImageSlot src={image} alt={`${listing.title}, view ${index + 2}`}
                    sizes="(max-width: 1023px) 33vw, 240px" />
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="mb-3 text-sm urw-bold">Featured Property</p>
          <h2 className="mb-4 text-3xl urw-bold md:text-5xl">{listing.title}</h2>
          <span className={`inline-block rounded-full px-3 py-1 text-sm urw-bold ${getPropertyStatusBadgeClasses(listing.status)}`}>
            {getPropertyStatusLabel(listing.status)}
          </span>
          {description && <p className="mt-4 text-lg text-zinc-700">{description}</p>}
          <Link href={`/properties/${listing.slug}`} className="mt-5 block underline underline-offset-4 urw-bold">
            View Property
          </Link>
        </div>
      </div>
    </section>
  );
}
