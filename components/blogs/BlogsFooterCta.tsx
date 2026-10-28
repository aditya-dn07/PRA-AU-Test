import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";
import Link from "next/link";
import type { BlogsFooterCtaSection } from "@/lib/blogs-page";

interface BlogsFooterCtaProps {
  data: BlogsFooterCtaSection | null;
}

const DEFAULT_HEADING = "Ready to Buy or Invest in Perth?";
const DEFAULT_TEXT =
  "Our team can help you understand pricing, availability and the right option for your situation.";
const DEFAULT_BUTTON_LABEL = "Contact Us";
const DEFAULT_BUTTON_URL = "/contact-us";

export default function BlogsFooterCta({ data }: BlogsFooterCtaProps) {
  const heading = data?.heading ?? DEFAULT_HEADING;
  const text = data?.text ?? DEFAULT_TEXT;
  const buttonLabel = data?.buttonLabel ?? DEFAULT_BUTTON_LABEL;
  const buttonUrl = data?.buttonUrl ?? DEFAULT_BUTTON_URL;

  const href = buttonUrl.startsWith("/") ? buttonUrl : `/${buttonUrl}`.replace(/\/+/g, "/");

  return (
    <section className="bg-zinc-900 text-white py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-4xl font-bold urw-bold mb-4 leading-tight">
          {heading}
        </h2>
        {<RichContent value={getRichField(data, "text")} fallback={text && (
          <p className="text-white/90 text-lg sentient-light mb-8 max-w-2xl mx-auto">
            {text}
          </p>
        )} />}
        <Link
          href={href}
          className="inline-flex items-center justify-center bg-[#ffcb05] hover:bg-[#e6b800] text-black font-semibold px-8 py-4 rounded-full transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase shadow-lg hover:shadow-xl"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
