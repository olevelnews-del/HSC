"use client";

import { useEffect, useRef, useState } from "react";
import { bnDigits } from "@/lib/chapters";
import { fetchPublicStats, type PublicStats } from "@/lib/supabase";

/* লাইভ প্যানেল — the first rows are measured on THIS device, in THIS
   browser, right now: the section in view (IntersectionObserver), a session
   timer, and how many of the chapter's 8 notes have been seen. The last row
   shows REAL aggregate counts from Supabase's public_stats view (students
   registered + chapters completed) when the fetch succeeds; when it fails
   the row falls back to "—" with the honest note. No fabricated numbers,
   ever. */

const TRACKED: { id: string; label: string; note?: number }[] = [
  { id: "s1", label: "নোট ১ · কাজ (Work)", note: 1 },
  { id: "sim-work", label: "সিমুলেশন · কোণে টানা ব্লক" },
  { id: "s2", label: "নোট ২ · নিট কাজ ও কাজ-শক্তি উপপাদ্য", note: 2 },
  { id: "s3", label: "নোট ৩ · গতিশক্তি", note: 3 },
  { id: "s4", label: "নোট ৪ · স্প্রিং", note: 4 },
  { id: "sim-spring", label: "সিমুলেশন · স্প্রিং" },
  { id: "s5", label: "নোট ৫ · বিভব শক্তি ও নিত্যতা", note: 5 },
  { id: "sim-energy", label: "সিমুলেশন · পড়ন্ত বস্তু" },
  { id: "s6", label: "নোট ৬ · হেলানো তল", note: 6 },
  { id: "s7", label: "নোট ৭ · ক্ষমতা ও দক্ষতা", note: 7 },
  { id: "sim-power", label: "সিমুলেশন · ক্ষমতা (পাম্প/ক্রেন)" },
  { id: "s8", label: "নোট ৮ · সংরক্ষণশীল বল + বাকিরা", note: 8 },
  { id: "cq", label: "CQ অনুশীলন" },
  { id: "cq-time-plan", label: "পরীক্ষার হলের সময়-পরিকল্পনা" },
  { id: "sanity-check", label: "উত্তর যাচাই (Sanity Check)" },
  { id: "mcq", label: "MCQ কুইক-চেক" },
];

const TOTAL_NOTES = 8;
const STORAGE_KEY = "kinetics-ch5-notes-seen";

const fmt = (s: number) => {
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
};

export default function LivePanel() {
  const [current, setCurrent] = useState("অধ্যায়ের শুরু · সূচিপত্র");
  const [seconds, setSeconds] = useState(0);
  const [seenNow, setSeenNow] = useState<Set<number>>(new Set());
  const [seenTotal, setSeenTotal] = useState<Set<number>>(new Set());
  const [stats, setStats] = useState<PublicStats | null>(null);
  const seenNowRef = useRef<Set<number>>(new Set());

  /* Real aggregate counts from Supabase (public_stats view). Null = the
     fetch failed or hasn't landed; the row then keeps its honest
     placeholder. */
  useEffect(() => {
    let live = true;
    void fetchPublicStats().then((s) => {
      if (live) setStats(s);
    });
    return () => {
      live = false;
    };
  }, []);

  /* Session timer — ticks only while the tab is visible. */
  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  /* Restore this device's stored progress. */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const arr = (JSON.parse(raw) as number[]).filter(
          (n) => n >= 1 && n <= TOTAL_NOTES,
        );
        setSeenTotal(new Set(arr));
      }
    } catch {
      /* storage unavailable — panel still works for this session */
    }
  }, []);

  /* Observe the chapter's sections: current-in-view + notes seen. */
  useEffect(() => {
    const byId = new Map(TRACKED.map((t) => [t.id, t]));
    const els = TRACKED.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0) return;

    const currentObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const t = byId.get(e.target.id);
            if (t) setCurrent(t.label);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    const seenObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const t = byId.get(e.target.id);
          if (!t?.note) continue;
          if (!seenNowRef.current.has(t.note)) {
            seenNowRef.current = new Set(seenNowRef.current).add(t.note);
            setSeenNow(seenNowRef.current);
            setSeenTotal((prev) => {
              const next = new Set(prev).add(t.note!);
              try {
                localStorage.setItem(
                  STORAGE_KEY,
                  JSON.stringify([...next].sort((a, b) => a - b)),
                );
              } catch {
                /* ignore */
              }
              return next;
            });
          }
        }
      },
      { threshold: 0.3 },
    );

    els.forEach((el) => {
      currentObs.observe(el);
      seenObs.observe(el);
    });
    return () => {
      currentObs.disconnect();
      seenObs.disconnect();
    };
  }, []);

  return (
    <div className="border border-line bg-white p-5">
      <p className="flex items-baseline gap-2">
        <span aria-hidden className="font-bold text-redpen">
          ●
        </span>
        <span className="font-display text-lg">লাইভ</span>
        <span className="text-sm text-navy/60">— এই ডিভাইসে, এই মুহূর্তে</span>
      </p>
      <dl className="mt-3">
        <div className="border-t border-line py-3">
          <dt className="text-sm font-semibold text-mustard-deep">
            তুমি এখন পড়ছো
          </dt>
          <dd className="mt-0.5 font-medium">{current}</dd>
        </div>
        <div className="border-t border-line py-3">
          <dt className="text-sm font-semibold text-mustard-deep">
            এই সেশনে পড়ার সময়
          </dt>
          <dd className="mono mt-0.5 text-lg font-semibold">{fmt(seconds)}</dd>
        </div>
        <div className="border-t border-line py-3">
          <dt className="text-sm font-semibold text-mustard-deep">অগ্রগতি</dt>
          <dd className="mt-0.5 font-medium">
            {bnDigits(seenNow.size)}/{bnDigits(TOTAL_NOTES)} নোট দেখা হয়েছে
          </dd>
          <dd
            aria-hidden
            className="mt-2 h-2 w-full border border-line bg-cream-2"
          >
            <div
              className="h-full bg-mustard"
              style={{ width: `${(seenNow.size / TOTAL_NOTES) * 100}%` }}
            />
          </dd>
          {seenTotal.size > seenNow.size && (
            <dd className="mt-1.5 text-sm text-navy/65">
              মোট অগ্রগতি (এই ডিভাইসে): {bnDigits(seenTotal.size)}/
              {bnDigits(TOTAL_NOTES)} নোট
            </dd>
          )}
        </div>
        {stats ? (
          <div className="border-t border-line py-3">
            <dt className="text-sm font-semibold text-mustard-deep">
              সবাই মিলে · এখন পর্যন্ত
            </dt>
            <dd className="mt-0.5 font-medium">
              নিবন্ধন করেছে{" "}
              <span className="mono font-semibold">
                {bnDigits(stats.students_count)}
              </span>{" "}
              জন শিক্ষার্থী
            </dd>
            <dd className="mt-0.5 font-medium">
              অধ্যায় পুরোপুরি শেষ হয়েছে{" "}
              <span className="mono font-semibold">
                {bnDigits(stats.chapters_completed_count)}
              </span>{" "}
              বার
            </dd>
          </div>
        ) : (
          <div className="border-t border-line py-3">
            <dt className="text-sm font-semibold text-mustard-deep">
              এখন কতজন পড়ছে
            </dt>
            <dd className="mono mt-0.5 text-lg font-semibold">—</dd>
            <dd className="mt-0.5 text-sm leading-relaxed text-navy/65">
              লাইভ পাঠক-গণনা শীঘ্রই চালু হচ্ছে — সবাই মিলে একসঙ্গে পড়ার হিসাবটা
              এলেই এখানে দেখা যাবে।
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
