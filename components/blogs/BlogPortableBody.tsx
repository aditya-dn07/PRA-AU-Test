import { internalReferenceHref } from "@/lib/rich-text";
import Image from "next/image";
import { Fragment, type ReactNode } from "react";

type SpanChild = {
  _type?: string;
  text?: string;
  marks?: string[];
};

type MarkDef = {
  _key?: string;
  _type?: string;
  href?: string;
  slug?: string;
  documentType?: string;
};

type PtBlock = {
  _type?: string;
  _key?: string;
  style?: string;
  children?: SpanChild[];
  listItem?: string;
  level?: number;
  markDefs?: MarkDef[];
  url?: string;
  alt?: string;
  caption?: string;
  title?: string;
  hasHeaderRow?: boolean;
  rows?: { _key?: string; cells?: string[] }[];
  tone?: string;
  text?: string;
  language?: string;
  code?: string;
};

function getVideoEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname.startsWith("/embed/")) {
        return `https://www.youtube.com${u.pathname}${u.search}`;
      }
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      return null;
    }
    if (host === "vimeo.com") {
      const parts = u.pathname.split("/").filter(Boolean);
      const id = parts[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
    return null;
  } catch {
    return null;
  }
}

function renderStyledText(
  text: string,
  marks: string[],
  markDefs: MarkDef[] | undefined,
  key: number
): ReactNode {
  let node: ReactNode = text;
  const decStrong = marks.includes("strong");
  const decEm = marks.includes("em");
  const annotationKeys = marks.filter((m) => m !== "strong" && m !== "em");

  if (decStrong && decEm) node = <strong className="font-bold italic">{text}</strong>;
  else if (decStrong) node = <strong>{text}</strong>;
  else if (decEm) node = <em>{text}</em>;

  for (const mk of annotationKeys) {
    const def = markDefs?.find((d) => d._key === mk);
    if (def?._type === "link" && def.href) {
      const href = def.href;
      const external = /^https?:\/\//i.test(href);
      node = (
        <a
          href={href}
          className="text-[#b45309] underline underline-offset-2 hover:text-black"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {node}
        </a>
      );
    }
  }

  return <span key={key}>{node}</span>;
}

const headingClasses = {
  h2: "text-3xl md:text-4xl font-bold text-black mb-5 mt-6 urw-bold",
  h3: "text-2xl md:text-3xl font-bold text-black mb-4 mt-6 urw-bold",
  h4: "text-xl md:text-2xl font-bold text-black mb-3 mt-5 urw-bold",
};

const paragraphClass =
  "text-zinc-700 text-lg leading-relaxed mb-6 sentient-light";

const listClass =
  "list-disc list-inside space-y-2 text-zinc-700 text-lg sentient-light mb-6 ml-4";

const orderedListClass =
  "list-decimal list-inside space-y-2 text-zinc-700 text-lg sentient-light mb-6 ml-4";

const blockquoteClass =
  "border-l-4 border-zinc-300 pl-4 md:pl-6 my-6 italic text-zinc-700 text-lg leading-relaxed sentient-light";

const calloutToneClass: Record<string, string> = {
  info: "border-blue-200 bg-blue-50 text-zinc-900",
  tip: "border-amber-300 bg-amber-50 text-zinc-900",
  note: "border-zinc-300 bg-zinc-50 text-zinc-800",
  warning: "border-red-300 bg-red-50 text-red-950",
};

export default function BlogPortableBody({ blocks }: { blocks: unknown[] }) {
  if (!blocks || !Array.isArray(blocks)) return null;

  const result: ReactNode[] = [];
  let listItems: ReactNode[] = [];
  let currentList: "bullet" | "number" | null = null;

  function flushList() {
    if (listItems.length === 0) return;
    const ListTag = currentList === "number" ? "ol" : "ul";
    const cls = currentList === "number" ? orderedListClass : listClass;
    result.push(
      <ListTag key={`list-${result.length}`} className={cls}>
        {listItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ListTag>
    );
    listItems = [];
    currentList = null;
  }

  for (let i = 0; i < blocks.length; i++) {
    const raw = blocks[i] as PtBlock;

    if (raw._type === "image" && raw.url) {
      flushList();
      result.push(
        <div key={raw._key ?? `img-${i}`} className="my-8">
          <div className="relative h-64 md:h-96 overflow-hidden rounded-lg">
            <Image
              src={raw.url}
              alt={raw.alt || ""}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
          {raw.caption ? (
            <p className="text-sm text-gray-600 mt-3 text-center italic">{raw.caption}</p>
          ) : null}
        </div>
      );
      continue;
    }

    if (raw._type === "blogBodyVideo" && raw.url) {
      flushList();
      const embed = getVideoEmbedUrl(raw.url);
      result.push(
        <figure key={raw._key ?? `vid-${i}`} className="my-8">
          {embed ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={embed}
                title={raw.caption || "Embedded video"}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="text-zinc-700 text-lg">
              <a
                href={raw.url}
                className="text-[#b45309] underline underline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open video link
              </a>
            </p>
          )}
          {raw.caption ? (
            <figcaption className="text-sm text-gray-600 mt-3 text-center italic">
              {raw.caption}
            </figcaption>
          ) : null}
        </figure>
      );
      continue;
    }

    if (raw._type === "blogBodyTable" && raw.rows && raw.rows.length > 0) {
      flushList();
      const hasHeader = raw.hasHeaderRow !== false;
      const headerRow = hasHeader ? raw.rows[0] : null;
      const bodyRows = hasHeader ? raw.rows.slice(1) : raw.rows;
      result.push(
        <div key={raw._key ?? `tbl-${i}`} className="my-8 overflow-x-auto">
          {raw.title ? (
            <p className="text-sm font-semibold text-zinc-800 mb-2 urw-bold">{raw.title}</p>
          ) : null}
          <table className="min-w-full border-collapse border border-zinc-300 text-left text-base text-zinc-800">
            {headerRow?.cells && headerRow.cells.length > 0 ? (
              <thead>
                <tr>
                  {headerRow.cells.map((cell, ci) => (
                    <th
                      key={ci}
                      className="border border-zinc-300 bg-zinc-100 px-3 py-2 font-semibold urw-bold"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {bodyRows.map((row, ri) => (
                <tr key={row._key ?? ri}>
                  {(row.cells || []).map((cell, ci) => (
                    <td key={ci} className="border border-zinc-300 px-3 py-2 align-top sentient-light">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (raw._type === "blogBodyCallout" && raw.text?.trim()) {
      flushList();
      const tone = raw.tone && calloutToneClass[raw.tone] ? raw.tone : "info";
      result.push(
        <aside
          key={raw._key ?? `callout-${i}`}
          className={`my-6 rounded-lg border px-4 py-4 text-lg leading-relaxed sentient-light ${calloutToneClass[tone]}`}
        >
          {raw.text.trim()}
        </aside>
      );
      continue;
    }

    if (raw._type === "blogBodyDivider") {
      flushList();
      result.push(<hr key={raw._key ?? `hr-${i}`} className="my-10 border-t border-zinc-200" />);
      continue;
    }

    if (raw._type === "blogBodyCodeBlock" && raw.code?.trim()) {
      flushList();
      result.push(
        <div key={raw._key ?? `code-${i}`} className="my-6">
          {raw.language ? (
            <p className="text-xs font-mono uppercase tracking-wide text-zinc-500 mb-1">{raw.language}</p>
          ) : null}
          <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm leading-relaxed text-zinc-100">
            <code>{raw.code}</code>
          </pre>
        </div>
      );
      continue;
    }

    if (raw._type !== "block" || !raw.children) continue;

    const markDefs = raw.markDefs;
    const listItem = raw.listItem;
    if (listItem === "bullet" || listItem === "number") {
      if (listItem !== currentList) {
        flushList();
        currentList = listItem;
      }
      listItems.push(
        <Fragment key={`${raw._key ?? i}-li-${listItems.length}`}>
          {raw.children.map((child, j) =>
            renderStyledText(child.text ?? "", child.marks ?? [], markDefs, j)
          )}
        </Fragment>
      );
      continue;
    }

    flushList();

    const style = raw.style || "normal";
    const inline = (
      <>
        {raw.children.map((child, j) =>
          renderStyledText(child.text ?? "", child.marks ?? [], markDefs, j)
        )}
      </>
    );

    if (style === "blockquote") {
      result.push(
        <blockquote key={raw._key ?? i} className={blockquoteClass}>
          {inline}
        </blockquote>
      );
      continue;
    }

    if (style === "h2") {
      result.push(
        <h2 key={raw._key ?? i} className={headingClasses.h2}>
          {inline}
        </h2>
      );
      continue;
    }
    if (style === "h3") {
      result.push(
        <h3 key={raw._key ?? i} className={headingClasses.h3}>
          {inline}
        </h3>
      );
      continue;
    }
    if (style === "h4") {
      result.push(
        <h4 key={raw._key ?? i} className={headingClasses.h4}>
          {inline}
        </h4>
      );
      continue;
    }

    result.push(
      <p key={raw._key ?? i} className={paragraphClass}>
        {inline}
      </p>
    );
  }

  flushList();
  return <>{result}</>;
}
