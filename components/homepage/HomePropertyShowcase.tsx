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
    <div className="space-y-12">
      {rooms.map((room) => {
        const configured = settings?.interiors?.find((item) => item.room === room.title);
        if (configured?.enabled === false) return null;
        const src = getSanityImageUrl(configured?.image);
        const description = src ? configured?.description : room.description;

        return (
          <section key={room.title} className="relative grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
            <div className="relative order-2 h-64 overflow-hidden md:order-1 md:h-96">
              <PropertyImageSlot src={src || `${permanPhotos}/${room.file}${photoSuffix}`}
                alt={configured?.alt || room.title}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 60vw, 36vw"
                imageClassName="object-cover object-center" />
            </div>
            <div className="order-1 md:order-2 md:py-4 md:before:absolute md:before:inset-y-0 md:before:left-[60%] md:before:w-px md:before:bg-zinc-300">
              <h2 className="text-3xl text-[#ffcb05] urw-bold md:text-4xl">{room.title}</h2>
              {description && <p className="mt-4 text-base leading-relaxed text-zinc-700 md:text-lg">{description}</p>}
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
  const gallery = [...new Set(details.images?.filter((image) => image !== details.image))].slice(0, 4);
  return (
    <section className="order-first self-start lg:order-none lg:sticky lg:top-8">
      <p className="mb-5 text-xs uppercase tracking-[0.2em] urw-bold">
        Featured Property
        <span aria-hidden className="mt-2 block h-1 w-20 bg-[#ffcb05]" />
      </p>
      <h2 className="mb-4 text-4xl leading-tight text-zinc-700 urw-bold md:text-5xl lg:text-6xl">{listing.title}</h2>
      <span className={`inline-block rounded-full px-3 py-1 text-sm urw-bold ${getPropertyStatusBadgeClasses(listing.status)}`}>
        {getPropertyStatusLabel(listing.status)}
      </span>
      {description && <p className="mt-4 text-lg leading-relaxed text-zinc-700">{description}</p>}
      <Link href={`/properties/${listing.slug}`} className="my-5 inline-block underline underline-offset-4 urw-bold">
        View Property
      </Link>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[3/2]">
        <PropertyImageSlot src={details.image} alt={listing.title}
          sizes="(max-width: 1023px) 100vw, 35vw" />
      </div>
      {gallery.length > 0 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {gallery.map((image, index) => (
            <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-md">
              <PropertyImageSlot src={image} alt={`${listing.title}, view ${index + 2}`}
                sizes="(max-width: 1023px) 25vw, 9vw" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
