"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { bnDigits } from "@/lib/chapters";
import { CH5_SEEN_KEY, CH5_SECTION_IDS } from "@/lib/ch5progress";

/**
 * Slim "your progress" strip for the home page. Reads the SAME
 * localStorage record the Chapter 5 ChapterProgress tracker writes
 * (seen section ids under CH5_SEEN_KEY) and computes the percentage
 * exactly the way the tracker does. Renders only when this device
 * actually has Chapter 5 progress — no saved progress, no strip:
 * no placeholder, no mock, nothing invented. Fail-soft: any storage
 * problem simply leaves the strip unrendered.
 */
export default function HomeProgress() {
  const [pct, setPct] = useState<number | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CH5_SEEN_KEY);
      if (!raw) return;
      const seen = JSON.parse(raw) as unknown;
      if (!Array.isArray(seen)) return;
      const valid = new Set<string>(CH5_SECTION_IDS);
      const count = seen.filter(
        (id): id is string => typeof id === "string" && valid.has(id),
      ).length;
      if (count === 0) return;
      setPct(Math.round((count / CH5_SECTION_IDS.length) * 100));
    } catch {
      /* storage unavailable — the strip just doesn't render */
    }
  }, []);

  if (pct === null) return null;
  const complete = pct >= 100;

  return (
    <section className="border-b border-[#d9e6f5] bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4">
        <p className="font-semibold">
          তোমার অগ্রগতি — অধ্যায় ৫:{" "}
          {complete
            ? "পুরোটা পড়া শেষ!"
            : `${bnDigits(pct)}% পড়া হয়েছে`}
        </p>
        <div
          aria-hidden
          className="h-2.5 w-44 shrink-0 border border-[#d9e6f5] bg-[#f4f8fe]"
        >
          <div
            className="h-full bg-[#2563eb] transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <Link
          href="/physics/work-power-energy"
          className="font-semibold text-[#1d4ed8] underline underline-offset-4"
        >
          {complete ? "আবার ঝালিয়ে নাও →" : "পড়া চালিয়ে যাও →"}
        </Link>
      </div>
    </section>
  );
}
