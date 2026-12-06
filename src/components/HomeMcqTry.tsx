"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * "Try a real question" — one real board MCQ lifted verbatim from the
 * verified Chapter 5 question bank (item C-31, চট্টগ্রাম বোর্ড ২০১৯),
 * with a check-answer interaction. The item is hardcoded rather than
 * imported so the home page does not pull the whole 391-item bank into
 * its bundle; wording, options, answer and solution match the bank
 * exactly. Its numbers are the hero spring sim's own preset family
 * (5 N, 10 cm → k = 50 N/m, the sim's default k).
 */
const MCQ = {
  provenance: "বোর্ড MCQ · চট্টগ্রাম বোর্ড ২০১৯",
  question:
    "কোনো স্প্রিংকে 5 N বল দ্বারা টেনে 10 cm প্রসারিত করা হলে, স্প্রিং ধ্রুবক কত হবে?",
  options: ["0.5 N·m⁻¹", "2 N·m⁻¹", "50 N·m⁻¹", "250 N·m⁻¹"],
  answer: 2,
  solution: "k = F/x = 5 / 0.10 = 50 N·m⁻¹।",
};

export default function HomeMcqTry() {
  const [picked, setPicked] = useState<number | null>(null);
  const correct = picked !== null && picked === MCQ.answer;

  return (
    <div className="lab-card p-5 sm:p-6">
      <p className="lab-label">{MCQ.provenance} · প্রশ্ন ব্যাংক থেকে</p>
      <p className="mt-2 text-lg font-semibold leading-relaxed">
        {MCQ.question}
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {MCQ.options.map((opt, i) => {
          const isPicked = picked === i;
          const isAnswer = i === MCQ.answer;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={isPicked}
              className={`rounded-md px-4 py-2.5 text-left font-mono text-base font-semibold ${
                picked === null
                  ? "border border-[#b9d2f2] bg-white text-[#102a43] hover:border-[#2563eb]"
                  : isAnswer
                    ? "bg-[#2563eb] text-white"
                    : isPicked
                      ? "border border-[#c93a2e] bg-[#c93a2e]/10 text-[#c93a2e]"
                      : "border border-[#d9e6f5] bg-white opacity-50"
              }`}
            >
              {picked !== null && isAnswer ? "✓ " : ""}
              {picked !== null && isPicked && !isAnswer ? "✗ " : ""}
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-4 rounded-md bg-[#eaf2fd] px-4 py-3" aria-live="polite">
          <p className="leading-relaxed">
            <span className={correct ? "font-bold" : "font-bold text-[#c93a2e]"}>
              {correct ? "ঠিক হয়েছে। " : "হয়নি — হিসাবটা দেখো: "}
            </span>
            <span className="font-mono font-semibold">{MCQ.solution}</span>{" "}
            ওপরের স্প্রিং সিমে k = 50 N/m বসানোই আছে — m বদলে দেখো এই
            ধ্রুবক দিয়েই প্রসারণ মিলে যায়।
          </p>
          <p className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
            <Link
              href="/physics/work-power-energy/questions/topic/spring"
              className="text-[#1d4ed8] underline underline-offset-4"
            >
              স্প্রিং টপিকের সব প্রশ্ন →
            </Link>
            <Link
              href="/physics/work-power-energy#lab-spring"
              className="text-[#1d4ed8] underline underline-offset-4"
            >
              নোটে দেখো: স্প্রিংয়ের ল্যাব →
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
