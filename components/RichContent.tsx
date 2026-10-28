import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "sanity";
import type { ReactNode } from "react";
import { internalReferenceHref } from "@/lib/rich-text";

// Inline elements keep existing paragraph/heading wrappers valid and inherit their styling.
export default function RichContent({ value, fallback }: {
  value?: PortableTextBlock[];
  fallback: ReactNode;
}) {
  if (!value?.length) return <>{fallback}</>;
  return <PortableText value={value} components={{
    block: {
      normal: ({ children }) => <span className="block">{children}</span>,
      h2: ({ children }) => <span className="block" role="heading" aria-level={2}>{children}</span>,
      h3: ({ children }) => <span className="block" role="heading" aria-level={3}>{children}</span>,
    },
    list: {
      bullet: ({ children }) => <span className="block" role="list">{children}</span>,
      number: ({ children }) => <span className="block" role="list">{children}</span>,
    },
    listItem: {
      bullet: ({ children }) => <span className="block" role="listitem">• {children}</span>,
      number: ({ children, index }) => <span className="block" role="listitem">{index + 1}. {children}</span>,
    },
    marks: {
      internalLink: ({ children, value: reference }) => {
        const href = internalReferenceHref(reference || {});
        return href ? <a href={href} className="underline">{children}</a> : <>{children}</>;
      },
      link: ({ children, value: link }) => {
        const href = typeof link?.href === "string" && /^(https?:\/\/|\/[^/]|mailto:|tel:)/i.test(link.href) ? link.href : undefined;
        return href ? <a href={href} className="underline">{children}</a> : <>{children}</>;
      },
    },
  }} />;
}
