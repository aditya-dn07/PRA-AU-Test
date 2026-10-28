import Link from "next/link";
import type { RelatedPage } from "@/lib/related-links";

export default function RelatedPages({ links }: { links?: RelatedPage[] | null }) {
  if (!links?.length) return null;
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8" aria-label="Related pages">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-2xl font-bold text-zinc-800 urw-bold">Related pages</h2>
        <ul className="space-y-3 sentient-light">
          {links.map((link) => (
            <li key={link._id}>
              <Link href={link.href} className="text-zinc-800 underline underline-offset-4 hover:text-black">{link.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
