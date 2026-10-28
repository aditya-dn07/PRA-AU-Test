"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Testimonials from "@/components/Testimonials";
import type { TestimonialsSectionData } from "@/lib/testimonials-section";
import type {
  InvestorsTestimonialsSection as InvestorsTestimonialsSectionType,
} from "@/lib/investors-page";

const DEFAULT_TITLE = "What Our Partners Say";
const DEFAULT_SUBTITLE =
  "Testimonials from investors, partners, or landowners can be featured here to build trust and credibility.";

interface InvestorsTestimonialsSectionProps {
  data: InvestorsTestimonialsSectionType | null | undefined;
}

export default function InvestorsTestimonialsSection({
  data,
}: InvestorsTestimonialsSectionProps) {
  const section = data ?? {
    title: DEFAULT_TITLE,
    subtitle: DEFAULT_SUBTITLE,
    testimonials: [],
  };
  const title = section.title ?? DEFAULT_TITLE;
  const subtitle = section.subtitle ?? DEFAULT_SUBTITLE;
  const testimonials = section.testimonials ?? [];
  const hasTestimonials =
    testimonials.length > 0 &&
    testimonials.some((t) => t.content?.trim());

  const initialData: TestimonialsSectionData | undefined = hasTestimonials
    ? {
        title,
        testimonials: testimonials.map((t) => ({
          name: t.name,
          role: t.role,
          content: t.content,
      contentRich: getRichField(t, "content"),
          image: t.image,
          rating: t.rating,
        })),
      }
    : undefined;

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Title + subtitle when no testimonials, or subtitle only when we have testimonials (Testimonials component shows title) */}
        {!hasTestimonials ? (
          <>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-800 urw-bold mb-4">
              {title}
            </h2>
            <p className="text-zinc-600 sentient-light text-base md:text-lg max-w-2xl">
              {<RichContent value={getRichField(section, "subtitle")} fallback={subtitle} />}
            </p>
          </>
        ) : (
          <p className="text-zinc-600 sentient-light text-base md:text-lg max-w-2xl mb-10">
            {<RichContent value={getRichField(section, "subtitle")} fallback={subtitle} />}
          </p>
        )}

        {/* Carousel when we have testimonials from Sanity */}
        {hasTestimonials && initialData && (
          <Testimonials initialData={initialData} />
        )}
      </div>
    </section>
  );
}
