import RichTextRenderer from "@/components/RichTextRenderer";
import Navbar from "@/components/Navbar";
import Banner from "@/components/footer-pages/Banner";
import PropertyImageSlot from "@/components/PropertyImageSlot";
import type { MediaPageData } from "@/lib/media-page";
import { getSanityImageUrl } from "@/lib/sanity-image";

// Australian releases issued by PRA Developments Limited.
const australianAnnouncements = [
  {
    title: "PRA lists five-bedroom townhouses in Rivervale",
    href: "https://www.todayinbusiness.com/article/961242123-pra-developments-lists-five-bedroom-townhouses-at-203-acton-avenue-rivervale",
    description: "PRA announced the Acton Avenue listing and shared the townhouse layouts and features.",
  },
  {
    title: "PRA announces upcoming Knutsford Avenue townhouses",
    href: "https://www.todayinbusiness.com/article/963175655-pra-developments-to-release-two-and-three-bedroom-homes-for-first-home-buyers-in-rivervale",
    description: "The Rivervale project includes two- and three-bedroom layouts.",
  },
];

function MediaCard({ title, image, href, description, coverage, cta, announcement = false }: {
  title: string;
  image: string;
  href: string;
  description?: string | import("sanity").PortableTextBlock[];
  coverage?: string;
  cta?: string;
  announcement?: boolean;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="relative aspect-[3/2]">
        <PropertyImageSlot src={image} alt={announcement ? "PRA Developments logo" : title}
          imageClassName={announcement ? "object-contain p-10" : undefined}
          sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 400px" />
      </div>
      <div className="flex flex-1 flex-col items-start p-5">
        {coverage && <p className="mb-2 text-sm text-zinc-600">{coverage}</p>}
        <h2 className="mb-3 text-xl urw-bold md:text-2xl">{title}</h2>
        {description && <RichTextRenderer content={description} paragraphClassName="mb-4 text-zinc-700" />}
        <a href={href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center rounded-full bg-[#ffcb05] px-5 text-black urw-bold">
          {cta || "Read at the Publisher"}
        </a>
      </div>
    </article>
  );
}

const coverageFor = (href: string, market?: string) => {
  if (market === "au") return "Australian coverage";
  if (market === "nz") return "New Zealand coverage";
  if (market === "company") return "Company news";
  try {
    return new URL(href).hostname.endsWith(".co.nz") ? "New Zealand coverage" : undefined;
  } catch {
    return undefined;
  }
};

export default function MediaPageClient({ data }: { data: MediaPageData | null }) {
  const banner = data?.bannerSection;
  const featured = data?.featuredArticleSection;
  const showFeatured = featured?.showSection !== false && featured?.heading && featured?.link;
  const cards = data?.cardsSection?.mediaItems?.filter((item) => item.link && item.title && item.link !== featured?.link) ?? [];

  const coveredLinks = new Set([showFeatured ? featured.link : undefined, ...cards.map(({ link }) => link)]);

  return (
    <>
      <Navbar />
      <Banner compact heading={banner?.title || "Media"} breadcrumbLabel={banner?.breadcrumbLabel || "Media"}
        backgroundImage={getSanityImageUrl(banner?.backgroundImage) || "/media/banner-bg.webp"} />
      <section aria-label="Media stories" className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {australianAnnouncements.filter(({ href }) => !coveredLinks.has(href)).map((announcement) => (
          <MediaCard key={announcement.href} {...announcement} announcement
            image="/main-logo-black.png" coverage="Australian company announcement" />
        ))}
        {showFeatured && featured?.heading && featured.link && (
          <MediaCard title={featured.heading} href={featured.link}
            image={getSanityImageUrl(featured.image) || "/DSC00416.webp"}
            description={featured.description || data?.cardsSection?.mediaItems?.find(({ link }) => link === featured.link)?.description} coverage={coverageFor(featured.link, featured.market)} cta={featured.ctaLabel} />
        )}
        {cards.map((item) => item.title && item.link && (
          <MediaCard key={item.link} title={item.title} href={item.link}
            image={getSanityImageUrl(item.image)} description={item.description} coverage={coverageFor(item.link, item.market)} />
        ))}
      </section>
    </>
  );
}
