import Link from "next/link";
import {
  bankTopicById,
  type BankItem,
} from "@/lib/questionbank";
import { bnDigits } from "@/lib/chapters";
import { bankAnswerSims } from "@/lib/answersims";
import AnswerSim from "@/components/AnswerSim";

/**
 * One question-bank item, rendered identically on the bank index page and
 * on the per-topic pages. The answer stays behind a native <details>
 * reveal. Items with an answer-sim spec in src/lib/answersims.ts also
 * render the compact AnswerSim (question's own numbers, live answer,
 * নোটে দেখো button) under the question.
 *
 * সম্পর্কিত অংশ links: the item's primary `related` link first, then one
 * link per additional tagged topic (multi-tagged questions point at every
 * note they draw on). Topic chips under the header link to the topic's
 * filtered question list.
 */

const CH = "/physics/work-power-energy";
const partLabels: [string, string][] = [
  ["ka", "ক"],
  ["kha", "খ"],
  ["ga", "গ"],
  ["gha", "ঘ"],
];
const optLabels = ["ক", "খ", "গ", "ঘ", "ঙ"];

/* English search aliases per topic id, so an English query ("spring",
   "incline") finds the Bangla-tagged questions too. Used only to build
   the card's data-search haystack for BankSearch. */
const topicAliases: Record<string, string> = {
  work: "work force displacement angle",
  "net-work": "net work work-energy theorem",
  kinetic: "kinetic energy momentum",
  spring: "spring constant energy",
  potential: "potential energy conservation",
  incline: "incline inclined plane friction",
  power: "power efficiency watt",
  conservative: "conservative force",
};

const typeWords: Record<BankItem["type"], string> = {
  cq: "cq সৃজনশীল",
  mcq: "mcq বহুনির্বাচনি",
  short: "সংক্ষিপ্ত জ্ঞানমূলক অনুধাবনমূলক",
  math: "গাণিতিক সমস্যা math",
};

export default function BankCard({
  q,
  index,
}: {
  q: BankItem;
  index: number;
}) {
  const topics = q.topics
    .map((id) => bankTopicById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const extraTopicLinks = topics.filter((t) => t.href !== q.related.href);

  /* Haystack for the bank search (BankSearch): question text, CQ parts,
     MCQ options, the item's title, its source/board label, its group and
     every tagged topic's name + id + English aliases. */
  const searchText = [
    q.question,
    q.parts ? Object.values(q.parts).join(" ") : "",
    q.options?.join(" ") ?? "",
    q.topic,
    q.provenance ?? "",
    q.group,
    typeWords[q.type],
    topics
      .map((t) => `${t.name} ${t.label} ${t.id} ${topicAliases[t.id] ?? ""}`)
      .join(" "),
  ].join(" ");

  return (
    <article
      data-bank-card=""
      data-search={searchText}
      className="border border-line bg-white p-5 sm:p-6"
    >
      <p className="flex flex-wrap items-baseline gap-x-3 text-sm">
        <span className="mono font-bold text-navy/50">
          {bnDigits(index + 1)}.
        </span>
        <span className="font-semibold text-mustard-deep">{q.topic}</span>
        {q.provenance && (
          <span className="mono text-xs text-navy/60">[{q.provenance}]</span>
        )}
        {q.incomplete && (
          <span className="font-bold text-redpen">তথ্য অসম্পূর্ণ</span>
        )}
      </p>

      {topics.length > 0 && (
        <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-navy/55">
          <span>টপিক:</span>
          {topics.map((t) => (
            <Link
              key={t.id}
              href={`${CH}/questions/topic/${t.id}`}
              className="underline underline-offset-4 hover:text-mustard-deep"
            >
              {t.name}
            </Link>
          ))}
        </p>
      )}

      <p className="mt-2 leading-relaxed whitespace-pre-line">
        {q.type === "cq" && <span className="font-bold">উদ্দীপক: </span>}
        {q.question}
      </p>

      {q.type === "cq" && q.parts && (
        <div className="mt-2 space-y-1.5">
          {partLabels.map(([key, label]) =>
            q.parts?.[key as keyof typeof q.parts] ? (
              <p key={key} className="leading-relaxed">
                <b>{label}.</b> {q.parts[key as keyof typeof q.parts]}
              </p>
            ) : null,
          )}
        </div>
      )}

      {q.type === "mcq" && q.options && (
        <div className="mt-2 grid gap-1 sm:grid-cols-2">
          {q.options.map((o, oi) => (
            <p key={oi} className="leading-relaxed">
              <b>{optLabels[oi]}.</b> {o}
            </p>
          ))}
        </div>
      )}

      {bankAnswerSims[q.id] && (
        <AnswerSim
          spec={bankAnswerSims[q.id]}
          noteHref={`${CH}${q.related.href}`}
          noteLabel={q.related.label}
        />
      )}

      <p className="mt-2">
        <Link
          href={`${CH}${q.related.href}`}
          className="annot text-base underline-offset-4 hover:underline"
        >
          → সম্পর্কিত অংশ: {q.related.label}
        </Link>
        {extraTopicLinks.map((t) => (
          <Link
            key={t.id}
            href={`${CH}${t.href}`}
            className="annot ml-4 text-base underline-offset-4 hover:underline"
          >
            → আরও: {t.label}
          </Link>
        ))}
      </p>

      <details className="mt-3 border-t border-dashed border-navy/15 pt-3">
        <summary className="cursor-pointer font-semibold text-mustard-deep hover:text-ink">
          উত্তর / সমাধান দেখো
        </summary>
        <div className="mt-2 border border-line border-l-4 border-l-mustard bg-cream-2 px-4 py-3 text-sm leading-relaxed">
          {q.type === "mcq" && (
            <p>
              <b>সঠিক উত্তর:</b> {q.answer}
            </p>
          )}
          {q.type === "math" && (
            <p>
              <b>উত্তর:</b> {q.answer}
            </p>
          )}
          {q.type === "short" && (
            <p className="whitespace-pre-line">{q.answer}</p>
          )}
          {q.solution && (
            <p className="mt-1 whitespace-pre-line">{q.solution}</p>
          )}
        </div>
      </details>
    </article>
  );
}
