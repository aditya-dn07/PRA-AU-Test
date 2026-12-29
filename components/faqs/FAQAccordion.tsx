"use client";

import { useId, useState } from "react";
import Image from "next/image";
import RichTextRenderer from "@/components/RichTextRenderer";
import type { PortableTextBlock } from "@/lib/faq-page";

interface FAQEntry {
  question: string;
  answer: string | PortableTextBlock[];
  answerRich?: import("sanity").PortableTextBlock[];
}

function withoutQuestionNumber(question: string) {
  return question.trim().replace(/^\d+[.)]\s*/, "");
}

function normalizeQuestion(question: string) {
  return withoutQuestionNumber(question).replace(/\s+/g, " ").toLowerCase();
}

export default function FAQAccordion({ entries, standalone = false }: { entries: FAQEntry[]; standalone?: boolean }) {
  const id = useId();
  const [expanded, setExpanded] = useState<number>();
  const seen = new Set<string>();
  const distinct = entries.filter(({ question, answer, answerRich }) => {
    const signature = JSON.stringify([normalizeQuestion(question), answerRich ?? answer], function (key, value) {
      return key === "_key" && ["block", "span"].includes(this._type) ? undefined : value;
    });
    if (seen.has(signature)) return false;
    seen.add(signature);
    return true;
  });
  const buildingQuestion = standalone
    ? distinct.find(({ question }) => normalizeQuestion(question) === "how do you build your properties?")
    : undefined;
  const buildingDetail = buildingQuestion
    ? distinct.find(({ question }) => normalizeQuestion(question) === "how do you build your properties in australia?")
    : undefined;

  return (
    <div className="divide-y divide-gray-200">
      {distinct.filter((item) => item !== buildingDetail).map((item, index) => {
        const answerId = `${id}-answer-${index}`;
        const open = expanded === index;
        const answers = item === buildingQuestion && buildingDetail ? [item, buildingDetail] : [item];
        return (
          <div key={index}>
            <h3>
              <button type="button" aria-controls={answerId} aria-expanded={open}
                onClick={() => setExpanded(open ? undefined : index)}
                className={`flex w-full items-center justify-between gap-8 py-6 text-left text-lg font-medium text-zinc-800 urw-bold ${standalone ? "md:text-xl transition-colors hover:text-[#ffcb05]" : ""}`}>
                <span>{standalone ? `${index + 1}. ${withoutQuestionNumber(item.question)}` : item.question}</span>
                <Image src="/plus.svg" alt="" width={24} height={24}
                  className={`size-6 shrink-0 motion-safe:transition-transform ${open ? "rotate-45" : ""}`} />
              </button>
            </h3>
            <div id={answerId} hidden={!open} className="pb-6 pt-2 text-zinc-700">
              {answers.map((answer, answerIndex) => (
                <div key={answerIndex}>
                  {answerIndex > 0 && <h4 className="mb-3 mt-5 font-medium urw-bold">{withoutQuestionNumber(answer.question)}</h4>}
                  <RichTextRenderer content={answer.answerRich ?? answer.answer}
                    paragraphClassName="mb-3 leading-relaxed sentient-light last:mb-0 md:text-lg"
                    listClassName="mb-3 list-inside leading-relaxed sentient-light md:text-lg"
                    listItemClassName="leading-relaxed sentient-light" />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
