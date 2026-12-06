"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * Study scaffolding around the chapter sims, built from the 2026-12-06
 * simulation-sites study (see docs / research notes):
 *  - PredictBox: Predict → Run → Compare, built in (Aviary / TeachSimLab
 *    pattern). The student must pick an answer before the compare line
 *    appears; the sim itself is never locked.
 *  - StepsBox: "৩ ধাপে পরীক্ষা করো" — three numbered steps, each changing
 *    exactly one variable (SciSim pattern).
 *  - AssumpBox: the model box every serious sim page carries — what the
 *    sim idealises away, stated honestly (TeachSimLab / PhysSandbox).
 *  - SimDataTable: a fillable table the student logs sim readouts into
 *    (ChemCollective / Aviary data-work pattern), kept in localStorage.
 *  - useSimShare + ShareSetupButton: the sim's slider state lives in the
 *    URL query (?wk.F=40&wk.theta=30 …) so a student or teacher can send
 *    one link to an exact experiment (myPhysicsLab / PhET pattern).
 */

/* ---------------- Predict → Run → Compare ---------------- */

export function PredictBox({
  question,
  options,
  answer,
  compare,
}: {
  question: string;
  options: string[];
  answer: number;
  compare: ReactNode;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const correct = picked !== null && picked === answer;
  return (
    <div className="mb-4 border border-line border-l-4 border-l-redpen bg-cream-2 px-4 py-3">
      <p className="annot text-base">আগে অনুমান করো →</p>
      <p className="mt-1 font-semibold leading-relaxed">{question}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((opt, i) => {
          const isPicked = picked === i;
          const isAnswer = i === answer;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={isPicked}
              className={`rounded-md px-3 py-1.5 text-sm font-bold ${
                picked === null
                  ? "border border-line bg-white hover:bg-mustard/40"
                  : isAnswer
                    ? "bg-navy text-cream"
                    : isPicked
                      ? "border border-redpen bg-redpen/10 text-redpen"
                      : "border border-line bg-white opacity-50"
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
        <p className="mt-2.5 text-sm leading-relaxed" aria-live="polite">
          <span className={correct ? "font-bold" : "font-bold text-redpen"}>
            {correct
              ? "অনুমান মিলেছে। "
              : "অনুমানটা মেলেনি — তাতে ক্ষতি নেই, ভুল অনুমানটাই মনে থাকে। "}
          </span>
          এবার চালাও চেপে রিডআউটে মিলিয়ে দেখো: {compare}
        </p>
      )}
    </div>
  );
}

/* ---------------- 3 numbered one-variable steps ---------------- */

const BN = ["১", "২", "৩", "৪"];

export function StepsBox({ steps }: { steps: string[] }) {
  return (
    <div className="mt-4 border border-line bg-white px-4 py-3">
      <p className="annot text-base">৩ ধাপে পরীক্ষা করো →</p>
      <ol className="mt-2 space-y-1.5">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-3 leading-relaxed">
            <span className="mono shrink-0 font-bold text-mustard-deep">
              {BN[i]}.
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- Assumptions / model box ---------------- */

export function AssumpBox({ items }: { items: string[] }) {
  return (
    <div className="mt-4 border border-dashed border-navy/30 bg-cream-2 px-4 py-3">
      <p className="text-xs font-bold uppercase tracking-wide text-navy/60">
        এই সিমে ধরে নেওয়া হয়েছে
      </p>
      <ul className="mt-1.5 space-y-1 text-sm leading-relaxed text-navy/75">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <span aria-hidden className="shrink-0 text-mustard-deep">
              —
            </span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Fillable data table (localStorage) ---------------- */

export function SimDataTable({
  storageKey,
  columns,
  current,
}: {
  storageKey: string;
  columns: string[];
  current: string[];
}) {
  const [rows, setRows] = useState<string[][]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRows(
            parsed.filter(
              (r): r is string[] =>
                Array.isArray(r) && r.every((c) => typeof c === "string"),
            ),
          );
        }
      }
    } catch {
      /* storage unavailable — the table just lives for this visit */
    }
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(rows));
    } catch {
      /* ignore */
    }
  }, [rows, loaded, storageKey]);

  return (
    <div className="mt-4 border border-line bg-cream-2 px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <p className="annot text-base">নিজের ডেটা টেবিল →</p>
        <button
          type="button"
          onClick={() => setRows((r) => [...r, current])}
          className="rounded-md bg-navy px-3 py-1.5 text-sm font-bold text-cream hover:bg-navy-2"
        >
          এই মানটা টেবিলে রাখো
        </button>
        {rows.length > 0 && (
          <button
            type="button"
            onClick={() => setRows([])}
            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-bold hover:bg-mustard/40"
          >
            টেবিল মুছে ফেলো
          </button>
        )}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-navy/70">
        সিম বদলে বদলে রিডআউটের মানগুলো এখানে জমাও — পাশাপাশি রাখলেই
        প্যাটার্নটা (কোনটা দ্বিগুণ হলে কোনটা কত গুণ হয়) নিজে চোখে পড়বে।
        টেবিলটা এই ডিভাইসেই সেভ থাকে।
      </p>
      {rows.length > 0 ? (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th
                    key={c}
                    className="border border-line bg-paper-deep px-2.5 py-1.5 text-left font-bold"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={i % 2 ? "bg-paper-deep/60" : "bg-white"}>
                  {r.map((cell, j) => (
                    <td
                      key={j}
                      className="border border-line px-2.5 py-1.5 font-mono"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-2 font-mono text-sm text-navy/50">
          এখনো কোনো সারি নেই — সিমটা একবার চালিয়ে প্রথম মানটা রাখো।
        </p>
      )}
    </div>
  );
}

/* ---------------- Shareable state in the URL ---------------- */

/** Parse one numeric URL value, clamped to the slider's own range. */
export function urlNum(
  raw: Record<string, string>,
  key: string,
  fallback: number,
  min: number,
  max: number,
): number {
  const v = Number(raw[key]);
  if (!Number.isFinite(v)) return fallback;
  return Math.min(max, Math.max(min, v));
}

/**
 * Two-way bind between a sim's state and the page URL. On mount, values
 * arriving as ?<prefix>.<key>=… are applied (a shared link restores the
 * exact setup); afterwards every change rewrites the query in place via
 * history.replaceState — no navigation, no scroll jump, hash untouched.
 */
export function useSimShare(
  prefix: string,
  values: Record<string, number | string | boolean>,
  apply: (raw: Record<string, string>) => void,
) {
  const applyRef = useRef(apply);
  applyRef.current = apply;
  const readyRef = useRef(false);
  const depKey = JSON.stringify(values);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const raw: Record<string, string> = {};
    let found = false;
    sp.forEach((v, k) => {
      if (k.startsWith(`${prefix}.`)) {
        raw[k.slice(prefix.length + 1)] = v;
        found = true;
      }
    });
    if (found) applyRef.current(raw);
    readyRef.current = true;
  }, [prefix]);

  useEffect(() => {
    if (!readyRef.current) return;
    const url = new URL(window.location.href);
    const vals = JSON.parse(depKey) as Record<
      string,
      number | string | boolean
    >;
    for (const k of Object.keys(vals)) {
      url.searchParams.set(`${prefix}.${k}`, String(vals[k]));
    }
    window.history.replaceState(null, "", url.toString());
  }, [depKey, prefix]);
}

export function ShareSetupButton() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setState("copied");
          window.setTimeout(() => setState("idle"), 2500);
        } catch {
          setState("failed");
        }
      }}
      className="rounded-md border border-line bg-cream-2 px-4 py-1.5 text-sm font-bold hover:bg-mustard/40"
    >
      {state === "copied"
        ? "লিংক কপি হয়েছে ✓"
        : state === "failed"
          ? "ঠিকানার বার থেকে লিংকটা কপি করো"
          : "এই সেটআপের লিংক কপি করো"}
    </button>
  );
}
