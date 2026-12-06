"use client";

import { useState } from "react";
import { bnDigits } from "@/lib/chapters";

/**
 * Live text search over the server-rendered question-bank cards on the
 * page. The cards (BankCard) carry a `data-search` haystack (question
 * text + CQ parts + options + provenance + group + topic names/ids);
 * this box filters them in place inside #bank-root: cards that don't
 * match are hidden, groups left empty are hidden with them, and the
 * index navs step aside while a search is active. Client-side only —
 * no new data, nothing leaves the device.
 *
 * Matching: every word in the query must appear (AND), case-insensitive,
 * and Bengali/English digits are treated as the same digit so "2019"
 * finds "২০১৯" and the other way round.
 */

const digitMap: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

const normalize = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[০-৯]/g, (d) => digitMap[d] ?? d);

export default function BankSearch({ total }: { total: number }) {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<number | null>(null);

  const apply = (raw: string) => {
    setQuery(raw);
    const root = document.getElementById("bank-root");
    if (!root) return;
    const terms = normalize(raw).split(/\s+/).filter(Boolean);

    if (terms.length === 0) {
      root
        .querySelectorAll<HTMLElement>("[data-bank-card], [data-bank-group], [data-hide-on-search]")
        .forEach((el) => {
          el.style.display = "";
        });
      root.querySelectorAll("[data-group-found]").forEach((el) => {
        el.textContent = "";
      });
      setFound(null);
      return;
    }

    let visible = 0;
    root.querySelectorAll<HTMLElement>("[data-bank-group]").forEach((group) => {
      let groupVisible = 0;
      group
        .querySelectorAll<HTMLElement>("[data-bank-card]")
        .forEach((card) => {
          const haystack = normalize(card.getAttribute("data-search") ?? "");
          const hit = terms.every((t) => haystack.includes(t));
          card.style.display = hit ? "" : "none";
          if (hit) groupVisible += 1;
        });
      group.style.display = groupVisible > 0 ? "" : "none";
      const badge = group.querySelector("[data-group-found]");
      if (badge) {
        badge.textContent =
          groupVisible > 0
            ? `খুঁজে পাওয়া গেছে ${bnDigits(groupVisible)}টি`
            : "";
      }
      visible += groupVisible;
    });
    root.querySelectorAll<HTMLElement>("[data-hide-on-search]").forEach((el) => {
      el.style.display = "none";
    });
    setFound(visible);
  };

  return (
    <div className="border border-line bg-white px-5 py-4">
      <label
        htmlFor="bank-search"
        className="font-display text-lg"
      >
        প্রশ্ন খোঁজো
      </label>
      <p className="mt-1 text-sm leading-relaxed text-navy/70">
        প্রশ্নের শব্দ, বোর্ডের নাম বা টপিক লিখলেই নিচের তালিকা সঙ্গে সঙ্গে
        ছাঁকা হবে — যেমন: স্প্রিং, spring, ঢাকা বোর্ড, ক্ষমতা।
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <input
          id="bank-search"
          type="search"
          value={query}
          onChange={(e) => apply(e.target.value)}
          placeholder="এখানে লিখে খোঁজো…"
          className="w-full max-w-md border border-line bg-paper px-3 py-2.5 outline-none focus:border-mustard"
        />
        {query.trim() !== "" && (
          <button
            type="button"
            onClick={() => apply("")}
            className="text-sm font-semibold text-mustard-deep underline underline-offset-4 hover:text-ink"
          >
            খোঁজা মুছে ফেলো
          </button>
        )}
      </div>
      {found !== null && (
        <p className="mt-3 font-semibold" role="status">
          {found > 0 ? (
            <>
              {bnDigits(found)}টি প্রশ্ন পাওয়া গেছে{" "}
              <span className="font-normal text-navy/60">
                (মোট {bnDigits(total)}টির মধ্যে)
              </span>
            </>
          ) : (
            "কোনো প্রশ্ন পাওয়া যায়নি — বানান বদলে, বা অন্য শব্দে খুঁজে দেখো।"
          )}
        </p>
      )}
    </div>
  );
}
