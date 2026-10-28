import RichContent from "@/components/RichContent";
import { getRichField } from "@/lib/rich-text";
import { internalReferenceHref } from "@/lib/rich-text";
import { PortableText } from "@portabletext/react";
import React from "react";

interface RichTextRendererProps {
  content: any;
  paragraphClassName?: string;
  listClassName?: string;
  listItemClassName?: string;
  linkClassName?: string;
}

export default function RichTextRenderer({
  content,
  paragraphClassName = "text-zinc-700 leading-relaxed sentient-light text-base md:text-[20px]",
  listClassName = "list-disc list-inside space-y-2 ml-4",
  listItemClassName = "text-zinc-700 leading-relaxed sentient-light text-base md:text-[20px]",
  linkClassName = "underline text-[#ffcb05] hover:text-[#e6b800] transition-colors",
}: RichTextRendererProps) {
  if (!content) return null;

  if (typeof content === "string") {
    return <p className={paragraphClassName}>{content}</p>;
  }

  // Ensure content is an array for PortableText
  if (!Array.isArray(content)) {
    // If it's an object but not an array, maybe it's a single block, wrap it
    if (content._type === 'block') {
      content = [content];
    } else if (content.text && typeof content.text === 'string') {
      // Handle legacy objects with a text field (e.g. {text: "..."})
      return <p className={paragraphClassName}>{content.text}</p>;
    } else if (React.isValidElement(content)) {
      return <div className={paragraphClassName}>{content}</div>;
    } else {
      return null;
    }
  }

  // Handle arrays of legacy objects (e.g. [{text: "..."}])
  if (content.length > 0 && !content[0]._type && content[0].text && typeof content[0].text === 'string') {
    return (
      <div className="space-y-4">
        {content.map((item: any, idx: number) => (
          <p key={idx} className={paragraphClassName}><RichContent value={getRichField(item, "text")} fallback={item.text} /></p>
        ))}
      </div>
    );
  }

  const components = {
    block: {
      normal: ({ children }: any) => (
        <p className={paragraphClassName}>{children}</p>
      ),
    },
    list: {
      bullet: ({ children }: any) => (
        <ul className={`${listClassName} list-disc`}>{children}</ul>
      ),
      number: ({ children }: any) => (
        <ol className={`${listClassName} list-decimal`}>{children}</ol>
      ),
    },
    listItem: {
      bullet: ({ children }: any) => (
        <li className={listItemClassName}>{children}</li>
      ),
      number: ({ children }: any) => (
        <li className={listItemClassName}>{children}</li>
      ),
    },
    marks: {
      internalLink: ({ children, value }: any) => {
        const href = internalReferenceHref(value || {});
        return href ? <a href={href} className={linkClassName}>{children}</a> : <>{children}</>;
      },
      strong: ({ children }: any) => <span className="font-bold">{children}</span>,
      em: ({ children }: any) => <span className="italic">{children}</span>,
      link: ({ children, value }: any) => {
        const rel = !value?.href?.startsWith("/") ? "noreferrer noopener" : undefined;
        const target = !value?.href?.startsWith("/") ? "_blank" : undefined;
        return (
          <a
            href={value?.href}
            rel={rel}
            target={target}
            className={linkClassName}
          >
            {children}
          </a>
        );
      },
    },
  };

  return <PortableText value={content} components={components as any} />;
}
