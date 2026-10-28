import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";
import Link from "next/link";
import type { BlogsInternalCtaSection } from "@/lib/blogs-page";

interface BlogsInternalCtaProps {
  data: BlogsInternalCtaSection | null;
}

const DEFAULT_TITLE = "Looking for Homes in Belmont or Perth?";
const DEFAULT_TEXT =
  "Explore our current projects or speak with our team about available and upcoming homes.";
const DEFAULT_PRIMARY_LABEL = "View Projects";
const DEFAULT_PRIMARY_URL = "/properties";
const DEFAULT_SECONDARY_LABEL = "Contact Us";
const DEFAULT_SECONDARY_URL = "/contact-us";

export default function BlogsInternalCta({ data }: BlogsInternalCtaProps) {
  const title = data?.title ?? DEFAULT_TITLE;
  const text = data?.text ?? DEFAULT_TEXT;
  const primaryLabel = data?.primaryButtonLabel ?? DEFAULT_PRIMARY_LABEL;
  const primaryUrl = data?.primaryButtonUrl ?? DEFAULT_PRIMARY_URL;
  const secondaryLabel = data?.secondaryButtonLabel ?? DEFAULT_SECONDARY_LABEL;
  const secondaryUrl = data?.secondaryButtonUrl ?? DEFAULT_SECONDARY_URL;

  const primaryHref = primaryUrl.startsWith("/") ? primaryUrl : `/${primaryUrl}`.replace(/\/+/g, "/");
  const secondaryHref = secondaryUrl.startsWith("/") ? secondaryUrl : `/${secondaryUrl}`.replace(/\/+/g, "/");

  return (
    <section className="mt-12 md:mt-16 border-y border-zinc-200 bg-zinc-50 py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-800 urw-bold mb-4 leading-tight">
          {title}
        </h2>
        {<RichContent value={getRichField(data, "text")} fallback={text && (
          <p className="text-zinc-600 text-lg sentient-light mb-8 max-w-2xl mx-auto">
            {text}
          </p>
        )} />}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#ffcb05] hover:bg-[#e6b800] text-black font-semibold px-8 py-4 rounded-full transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-zinc-800 text-zinc-800 hover:bg-zinc-800 hover:text-white font-semibold px-8 py-4 rounded-full transition-colors urw-bold text-sm tracking-[0.1em] uppercase"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
