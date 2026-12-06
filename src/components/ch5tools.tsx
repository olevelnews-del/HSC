"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { bnDigits } from "@/lib/chapters";
import { fmt } from "@/components/chapter5";
import {
  makePhotoCard,
  downloadBlob,
  shareOrDownload,
  type PhotoCardSpec,
} from "@/lib/photocard";
import { postStudentLead, upsertChapterProgress } from "@/lib/supabase";
import { CH5_SEEN_KEY } from "@/lib/ch5progress";

/* ------------------------------------------------------------------ */
/* Shared storage keys (all on-device only until Supabase lands).      */
/* ------------------------------------------------------------------ */
export const VISITOR_KEY = "kinetics-ch5-visitor";
const SEEN_KEY = CH5_SEEN_KEY;
const HIGHLIGHT_KEY = "kinetics-ch5-highlights";
const LINKS_KEY = "kinetics-ch5-saved-links";
const noteKey = (id: string) => `kinetics-ch5-mynote-${id}`;

type Visitor = { name: string; school: string; mobile: string };

function readVisitor(): Visitor | null {
  try {
    const raw = localStorage.getItem(VISITOR_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Visitor;
    return v?.name ? v : null;
  } catch {
    return null;
  }
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — feature degrades to this session only */
  }
}

/* ------------------------------------------------------------------ */
/* Photo-card buttons (download + share) for a given card spec.        */
/* ------------------------------------------------------------------ */
export function CardButtons({
  spec,
  filename,
  label,
}: {
  spec: PhotoCardSpec;
  filename: string;
  label: string;
}) {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const run = async (share: boolean) => {
    setBusy(true);
    try {
      const blob = await makePhotoCard(spec);
      if (share) {
        const r = await shareOrDownload(blob, filename, spec.headline);
        setDone(r === "shared" ? "শেয়ার হয়েছে ✓" : "ডাউনলোড হয়েছে ✓");
      } else {
        downloadBlob(blob, filename);
        setDone("ডাউনলোড হয়েছে ✓");
      }
    } catch {
      setDone("কার্ড তৈরি হয়নি — আবার চেষ্টা করো");
    } finally {
      setBusy(false);
    }
  };
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={() => run(false)}
        className="rounded-md bg-navy px-4 py-1.5 text-sm font-bold text-cream hover:bg-navy-2 disabled:opacity-40"
      >
        {label}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => run(true)}
        className="rounded-md border border-line bg-cream-2 px-4 py-1.5 text-sm font-bold hover:bg-mustard/40 disabled:opacity-40"
      >
        শেয়ার করো
      </button>
      {done && <span className="text-sm font-semibold text-mustard-deep">{done}</span>}
    </span>
  );
}

/** "অধ্যায় শুরু করলাম" card — sits at the chapter's start area. */
export function StartCardButton() {
  const [name, setName] = useState("");
  useEffect(() => {
    setName(readVisitor()?.name ?? "");
  }, []);
  return (
    <div className="flex flex-wrap items-center gap-3 border border-line bg-white px-5 py-3.5">
      <p className="annot text-lg">শুরুটা জানিয়ে দাও →</p>
      <p className="text-sm leading-relaxed text-navy/75">
        অধ্যায় শুরু করার ফটো কার্ড — ডাউনলোড করে বন্ধুদের সঙ্গে শেয়ার করতে
        পারো।
      </p>
      <span className="ml-auto">
        <CardButtons
          label="শুরুর কার্ড বানাও"
          filename="kinetics-ch5-start.png"
          spec={{
            headline: "অধ্যায় শুরু করলাম!",
            lines: [
              "অধ্যায় ৫ · কাজ, শক্তি ও ক্ষমতা",
              "পদার্থবিজ্ঞান ১ম পত্র · HSC",
            ],
            studentName: name || undefined,
          }}
        />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STAGE 4 — the one-time form gate for the free demo chapter.         */
/* ------------------------------------------------------------------ */
export function ChapterGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<"loading" | "form" | "open">("loading");
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setState(readVisitor() ? "open" : "form");
  }, []);

  /* While the form is up, lock page scroll behind the overlay. */
  useEffect(() => {
    if (state === "open") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [state]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = mobile.replace(/[\s-]/g, "");
    if (!name.trim() || !school.trim()) {
      setError("নাম আর স্কুল/কলেজের নামটা লিখো।");
      return;
    }
    if (!/^(\+?880|0)1[3-9]\d{8}$/.test(digits)) {
      setError("মোবাইল নম্বরটা ঠিক করে লিখো (যেমন 01XXXXXXXXX)।");
      return;
    }
    const visitor = {
      name: name.trim(),
      school: school.trim(),
      mobile: digits,
    } satisfies Visitor;
    save(VISITOR_KEY, visitor);
    /* Also register the lead in Supabase (students table). Fire-and-forget:
       if the network/backend is unreachable the chapter still opens and
       the local behaviour is exactly as before. */
    void postStudentLead(visitor);
    setState("open");
  };

  const inputCls =
    "w-full border border-line bg-cream-2 px-3 py-2.5 text-base outline-none focus:border-mustard-deep";
  return (
    <>
      {children}
      {state !== "open" && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-paper px-4 py-10">
          <div className="mx-auto max-w-xl border border-line bg-white p-6 shadow-[5px_5px_0_0_#D9E6F5]">
            {state === "loading" ? (
              <p className="text-navy/60">এক মুহূর্ত…</p>
            ) : (
              <>
                <p className="text-sm font-semibold text-mustard-deep">
                  অধ্যায় ৫ · পুরোটা ফ্রি · একবারই লাগবে
                </p>
                <h2 className="mt-1 text-xl font-bold leading-snug">
                  অধ্যায়টা খোলার আগে নিজের পরিচয়টা দাও
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy/75">
                  অধ্যায় ৫ সবার জন্য ফ্রি। শুধু প্রথমবার এই ছোট্ট ফর্মটা
                  পূরণ করলেই পুরো অধ্যায় খুলে যাবে — কোনো লগইন বা পেমেন্ট
                  লাগবে না। তথ্যগুলো শুধু তোমার পড়ার অগ্রগতি আর কার্ডের
                  জন্যই ব্যবহার হবে।
                </p>
                <form onSubmit={submit} className="mt-4 space-y-3">
                  <label className="block">
                    <span className="text-sm font-semibold">তোমার নাম</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputCls}
                      placeholder="নাম লিখো"
                      autoComplete="name"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm font-semibold">
                      স্কুল / কলেজের নাম
                    </span>
                    <input
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      className={inputCls}
                      placeholder="প্রতিষ্ঠানের নাম লিখো"
                      autoComplete="organization"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm font-semibold">মোবাইল নম্বর</span>
                    <input
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className={inputCls}
                      placeholder="01XXXXXXXXX"
                      inputMode="tel"
                      autoComplete="tel"
                    />
                  </label>
                  {error && (
                    <p className="border-l-4 border-redpen bg-redpen/5 px-3 py-2 text-sm">
                      <span className="font-bold text-redpen">✗ </span>
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="rounded-md bg-mustard px-6 py-2.5 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
                  >
                    অধ্যায়টা খোলো →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* STAGE 3 — chapter progress bar: white track, BLUE fill.             */
/* ------------------------------------------------------------------ */
const PROGRESS_SECTIONS: { id: string; label: string }[] = [
  { id: "s1", label: "নোট ১" },
  { id: "sim-work", label: "Work সিম" },
  { id: "s2", label: "নোট ২" },
  { id: "s3", label: "নোট ৩" },
  { id: "s4", label: "নোট ৪" },
  { id: "sim-spring", label: "Spring সিম" },
  { id: "s5", label: "নোট ৫" },
  { id: "sim-energy", label: "Energy সিম" },
  { id: "s6", label: "নোট ৬" },
  { id: "s7", label: "নোট ৭" },
  { id: "sim-power", label: "Power সিম" },
  { id: "s8", label: "নোট ৮" },
  { id: "cq", label: "CQ" },
  { id: "sanity-check", label: "Sanity Check" },
  { id: "mcq", label: "MCQ" },
  { id: "chapter-test", label: "অধ্যায় টেস্ট" },
];

export function ChapterProgress({ bankCount }: { bankCount: number }) {
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [name, setName] = useState("");
  const [restored, setRestored] = useState(false);
  const seenRef = useRef<Set<string>>(new Set());
  const lastSentPct = useRef(-1);

  useEffect(() => {
    const stored = load<string[]>(SEEN_KEY, []);
    seenRef.current = new Set(stored);
    setSeen(new Set(stored));
    setName(readVisitor()?.name ?? "");
    setRestored(true);
  }, []);

  useEffect(() => {
    const els = PROGRESS_SECTIONS.map((s) =>
      document.getElementById(s.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        let changed = false;
        for (const e of entries) {
          if (e.isIntersecting && !seenRef.current.has(e.target.id)) {
            seenRef.current.add(e.target.id);
            changed = true;
          }
        }
        if (changed) {
          const next = new Set(seenRef.current);
          setSeen(next);
          save(SEEN_KEY, [...next]);
        }
      },
      { threshold: 0.25 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const total = PROGRESS_SECTIONS.length;
  const pct = Math.round((seen.size / total) * 100);
  const complete = seen.size >= total;

  /* Sync progress to Supabase (device-keyed chapter_progress row) whenever
     the percentage changes. Fire-and-forget: localStorage stays the
     on-device source of truth, and a failed sync changes nothing here. */
  useEffect(() => {
    if (!restored || lastSentPct.current === pct) return;
    lastSentPct.current = pct;
    void upsertChapterProgress("work-power-energy", pct);
  }, [pct, restored]);

  return (
    <div className="border border-line bg-white px-5 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-display text-lg">তোমার পড়ার অগ্রগতি</p>
        <p className="mono text-sm font-semibold">
          {bnDigits(pct)}% পড়া হয়েছে · {bnDigits(100 - pct)}% বাকি আছে
        </p>
      </div>
      <div
        aria-hidden
        className="mt-2 h-3 w-full border border-line bg-white dark:bg-cream"
      >
        <div
          className="h-full bg-[#2563EB] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-navy/65">
        {complete
          ? "অধ্যায়ের প্রতিটা অংশ দেখা শেষ — অভিনন্দন!"
          : `${bnDigits(seen.size)}/${bnDigits(total)}টি অংশ দেখা হয়েছে (এই ডিভাইসে)। নোট, সিম, CQ, MCQ আর টেস্ট — সব মিলিয়ে হিসাবটা হয়।`}
      </p>
      {complete && (
        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-dashed border-navy/15 pt-3">
          <p className="annot text-lg">অধ্যায় শেষের কার্ডটা নিয়ে যাও →</p>
          <CardButtons
            label="শেষের কার্ড বানাও"
            filename="kinetics-ch5-complete.png"
            spec={{
              headline: "অধ্যায় শেষ করলাম!",
              lines: [
                "অধ্যায় ৫ · কাজ, শক্তি ও ক্ষমতা",
                `৮টি নোট · ৫টি সিমুলেশন · ${bnDigits(bankCount)}টি প্রশ্নের ব্যাংক`,
              ],
              studentName: name || undefined,
            }}
          />
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STAGE 2a — highlight / underline inside notes.                      */
/* Students select note text and mark it: mustard highlight or the     */
/* teacher-style red underline. Marks persist per note in              */
/* localStorage as {text, nth, kind} and are re-applied on load by     */
/* walking the note's text nodes.                                      */
/* ------------------------------------------------------------------ */
type MarkEntry = { text: string; nth: number; kind: "hl" | "ul" };
type MarkStore = Record<string, MarkEntry[]>;

function noteContainers(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>("[data-note-body]")];
}

function unwrapMarks(root: HTMLElement) {
  root.querySelectorAll(".hl-user, .ul-user").forEach((el) => {
    el.replaceWith(...[...el.childNodes]);
  });
  root.normalize();
}

function applyMarksToNote(root: HTMLElement, entries: MarkEntry[]) {
  unwrapMarks(root);
  for (const entry of entries) {
    // Recompute the text-node map for every entry: wrapping changes the
    // node list, but never the concatenated text.
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.parentElement?.closest("a, button, textarea, input, .hl-user, .ul-user")
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    });
    const nodes: Text[] = [];
    let full = "";
    let node: Node | null;
    while ((node = walker.nextNode())) {
      nodes.push(node as Text);
      full += node.textContent ?? "";
    }
    // Locate the nth occurrence of the stored text.
    let start = -1;
    let from = 0;
    for (let i = 0; i <= entry.nth; i++) {
      start = full.indexOf(entry.text, from);
      if (start === -1) break;
      from = start + 1;
    }
    if (start === -1) continue;
    const end = start + entry.text.length;
    // Wrap the [start, end) span, splitting text nodes as needed.
    let offset = 0;
    for (const t of nodes) {
      const len = t.textContent?.length ?? 0;
      const s = Math.max(0, start - offset);
      const e = Math.min(len, end - offset);
      if (e > s && offset + len > start && offset < end) {
        const target = s > 0 ? t.splitText(s) : t;
        if (e - s < (target.textContent?.length ?? 0))
          target.splitText(e - s);
        const mark = document.createElement(
          entry.kind === "hl" ? "mark" : "span",
        );
        mark.className = entry.kind === "hl" ? "hl-user" : "ul-user";
        target.parentNode?.insertBefore(mark, target);
        mark.appendChild(target);
      }
      offset += len;
    }
  }
}

function applyAllMarks() {
  const store = load<MarkStore>(HIGHLIGHT_KEY, {});
  for (const root of noteContainers()) {
    const id = root.dataset.noteBody;
    if (id && store[id]?.length) applyMarksToNote(root, store[id]);
  }
}

export function HighlightManager() {
  const [bar, setBar] = useState<{ x: number; y: number } | null>(null);
  const pending = useRef<{ noteId: string; text: string; nth: number } | null>(
    null,
  );

  useEffect(() => {
    // Restore saved marks once the notes are in the DOM.
    const t = setTimeout(applyAllMarks, 350);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onUp = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setBar(null);
        return;
      }
      const text = sel.toString().trim();
      if (text.length < 2) {
        setBar(null);
        return;
      }
      const range = sel.getRangeAt(0);
      const host = (
        range.commonAncestorContainer.nodeType === Node.TEXT_NODE
          ? range.commonAncestorContainer.parentElement
          : (range.commonAncestorContainer as HTMLElement)
      )?.closest<HTMLElement>("[data-note-body]");
      if (!host?.dataset.noteBody) {
        setBar(null);
        return;
      }
      // Occurrence index of the selection, computed on the SAME text basis
      // applyMarksToNote uses: accepted text nodes concatenated in order.
      // The selection's start offset in that string tells us how many full
      // occurrences of `text` come before it.
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
          n.parentElement?.closest("a, button, textarea, input, .hl-user, .ul-user")
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
      });
      let full = "";
      let selStart = -1;
      let node: Node | null;
      while ((node = walker.nextNode())) {
        if (node === range.startContainer) {
          selStart = full.length + range.startOffset;
        }
        full += node.textContent ?? "";
      }
      if (selStart === -1) {
        // Selection starts inside an excluded element — approximate by the
        // first occurrence at/after the visible position.
        selStart = full.indexOf(text);
        if (selStart === -1) {
          setBar(null);
          return;
        }
      }
      let nth = 0;
      let q = full.indexOf(text);
      while (q !== -1 && q < selStart) {
        nth += 1;
        q = full.indexOf(text, q + 1);
      }
      pending.current = { noteId: host.dataset.noteBody, text, nth };
      const rect = range.getBoundingClientRect();
      setBar({
        x: Math.min(rect.left, window.innerWidth - 190),
        y: Math.max(8, rect.top - 46),
      });
    };
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchend", onUp);
    return () => {
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchend", onUp);
    };
  }, []);

  const apply = (kind: "hl" | "ul") => {
    const p = pending.current;
    if (!p) return;
    const store = load<MarkStore>(HIGHLIGHT_KEY, {});
    const list = store[p.noteId] ?? [];
    list.push({ text: p.text, nth: p.nth, kind });
    store[p.noteId] = list;
    save(HIGHLIGHT_KEY, store);
    const root = document.querySelector<HTMLElement>(
      `[data-note-body="${p.noteId}"]`,
    );
    if (root) applyMarksToNote(root, list);
    window.getSelection()?.removeAllRanges();
    setBar(null);
  };

  if (!bar) return null;
  return (
    <div
      className="fixed z-50 flex gap-1 border border-ink bg-navy p-1"
      style={{ left: bar.x, top: bar.y }}
    >
      <button
        type="button"
        onClick={() => apply("hl")}
        className="bg-mustard px-3 py-1 text-sm font-bold text-navy"
      >
        হাইলাইট
      </button>
      <button
        type="button"
        onClick={() => apply("ul")}
        className="bg-cream px-3 py-1 text-sm font-bold text-redpen underline decoration-2 underline-offset-2"
      >
        দাগ দাও
      </button>
    </div>
  );
}

/** Per-note tools row: personal note box + clear-my-marks. */
export function NoteTools({ noteId }: { noteId: string }) {
  const [text, setText] = useState("");
  const [savedAt, setSavedAt] = useState("");
  useEffect(() => {
    try {
      setText(localStorage.getItem(noteKey(noteId)) ?? "");
    } catch {
      /* ignore */
    }
  }, [noteId]);

  const onChange = (v: string) => {
    setText(v);
    try {
      localStorage.setItem(noteKey(noteId), v);
      setSavedAt("সেভ হয়েছে ✓");
    } catch {
      setSavedAt("");
    }
  };

  const clearMarks = () => {
    const store = load<MarkStore>(HIGHLIGHT_KEY, {});
    delete store[noteId];
    save(HIGHLIGHT_KEY, store);
    const root = document.querySelector<HTMLElement>(
      `[data-note-body="${noteId}"]`,
    );
    if (root) unwrapMarks(root);
  };

  return (
    <div className="mt-3 border border-dashed border-navy/25 bg-cream-2 px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-bold">আমার নোট</p>
        <p className="text-xs text-navy/60">
          নোটের লেখা সিলেক্ট করলেই হাইলাইট / দাগ দেওয়ার অপশন আসবে — সব এই
          ডিভাইসেই সেভ থাকে।
        </p>
        <button
          type="button"
          onClick={clearMarks}
          className="ml-auto text-xs font-semibold text-redpen underline-offset-2 hover:underline"
        >
          এই নোটের সব দাগ মুছো
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        placeholder="নিজের ভাষায় যা মনে রাখতে চাও, এখানে লিখে রাখো…"
        className="mt-2 w-full border border-line bg-white px-3 py-2 text-sm leading-relaxed outline-none focus:border-mustard-deep"
      />
      {savedAt && (
        <p className="mt-1 text-xs font-semibold text-mustard-deep">{savedAt}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STAGE 2b — save-links: the student's own bookmark box.              */
/* ------------------------------------------------------------------ */
type SavedLink = { title: string; url: string };

export function SaveLinks() {
  const [links, setLinks] = useState<SavedLink[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setLinks(load<SavedLink[]>(LINKS_KEY, []));
  }, []);

  const add = () => {
    const u = url.trim();
    if (!u || !/^https?:\/\//i.test(u)) {
      setError("লিংকটা http:// বা https:// দিয়ে শুরু হতে হবে।");
      return;
    }
    const next = [
      ...links,
      { title: title.trim() || u, url: u },
    ];
    setLinks(next);
    save(LINKS_KEY, next);
    setTitle("");
    setUrl("");
    setError("");
  };

  const remove = (i: number) => {
    const next = links.filter((_, j) => j !== i);
    setLinks(next);
    save(LINKS_KEY, next);
  };

  const inputCls =
    "w-full border border-line bg-cream-2 px-3 py-2 text-sm outline-none focus:border-mustard-deep";
  return (
    <div className="border border-line bg-white p-5">
      <p className="font-display text-lg">আমার সেভ করা লিংক</p>
      <p className="mt-1 text-sm leading-relaxed text-navy/70">
        পড়তে পড়তে কাজের মনে হওয়া যেকোনো লিংক — Google Drive, YouTube বা
        অন্য যেকোনো পেজ — এখানে সেভ করে রাখো। এই ডিভাইসেই থাকে।
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1.4fr_auto]">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="লিংকের নাম (যেমন: ক্লাসের ভিডিও)"
          className={inputCls}
        />
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://…"
          inputMode="url"
          className={inputCls}
        />
        <button
          type="button"
          onClick={add}
          className="rounded-md bg-navy px-4 py-2 text-sm font-bold text-cream hover:bg-navy-2"
        >
          সেভ করো
        </button>
      </div>
      {error && <p className="mt-2 text-sm font-semibold text-redpen">✗ {error}</p>}
      {links.length > 0 && (
        <ul className="mt-3 divide-y divide-line border-t border-line">
          {links.map((l, i) => (
            <li key={i} className="flex items-baseline gap-3 py-2">
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-mustard-deep underline-offset-4 hover:underline"
              >
                {l.title} →
              </a>
              <span className="mono truncate text-xs text-navy/50">{l.url}</span>
              <button
                type="button"
                onClick={() => remove(i)}
                className="ml-auto shrink-0 text-xs font-semibold text-redpen hover:underline"
              >
                মুছো
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STAGE 5 — chapter test: student-set target, random bank MCQ,        */
/* countdown timer, score, review, result photo card.                  */
/* ------------------------------------------------------------------ */
export type TestItem = {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  solution: string;
  relatedHref: string;
  relatedLabel: string;
  provenance: string | null;
};

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const mmss = (s: number) =>
  `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(
    Math.max(0, s) % 60,
  ).padStart(2, "0")}`;

export function ChapterTest({ pool }: { pool: TestItem[] }) {
  const [phase, setPhase] = useState<"setup" | "running" | "done">("setup");
  const [minutes, setMinutes] = useState(20);
  const [count, setCount] = useState(20);
  const [items, setItems] = useState<TestItem[]>([]);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [left, setLeft] = useState(0);
  const [usedSec, setUsedSec] = useState(0);
  const [name, setName] = useState("");
  const totalSec = useRef(0);
  const startedAt = useRef(0);

  useEffect(() => {
    setName(readVisitor()?.name ?? "");
  }, []);

  const finish = useCallback(() => {
    setUsedSec(
      Math.min(
        totalSec.current,
        Math.round((Date.now() - startedAt.current) / 1000),
      ),
    );
    setPhase("done");
  }, []);

  useEffect(() => {
    if (phase !== "running") return;
    const id = setInterval(() => {
      const remain = Math.round(
        totalSec.current - (Date.now() - startedAt.current) / 1000,
      );
      setLeft(remain);
      if (remain <= 0) {
        clearInterval(id);
        finish();
      }
    }, 500);
    return () => clearInterval(id);
  }, [phase, finish]);

  const start = () => {
    const n = Math.max(1, Math.min(count, pool.length));
    setItems(shuffle(pool).slice(0, n));
    setPicked({});
    totalSec.current = Math.max(1, minutes) * 60;
    startedAt.current = Date.now();
    setLeft(totalSec.current);
    setPhase("running");
  };

  const score = items.filter((it, i) => picked[i] === it.answerIndex).length;
  const pct = items.length ? Math.round((score / items.length) * 100) : 0;

  return (
    <div id="chapter-test" className="scroll-mt-24 border border-line bg-white p-5 sm:p-6">
      <p className="text-sm font-semibold text-mustard-deep">
        অধ্যায় টেস্ট · নিজের টার্গেট নিজে ঠিক করো
      </p>
      <h3 className="mt-1 text-xl font-bold leading-snug">
        ব্যাংকের প্রশ্ন থেকে র‍্যান্ডম টেস্ট
      </h3>

      {phase === "setup" && (
        <>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/75">
            কত মিনিটে কয়টা MCQ দেবে, নিজে ঠিক করো — প্রশ্ন আসবে এই অধ্যায়ের
            ব্যাংক থেকে এলোমেলোভাবে (মোট {bnDigits(pool.length)}টি MCQ থেকে)।
            সময় শেষ হলেই টেস্ট নিজে নিজে জমা হয়ে যাবে।
          </p>
          <div className="mt-4 flex flex-wrap items-end gap-4">
            <label className="block">
              <span className="text-sm font-semibold">সময় (মিনিট)</span>
              <input
                type="number"
                min={1}
                max={120}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value) || 1)}
                className="mt-1 w-28 border border-line bg-cream-2 px-3 py-2 font-mono outline-none focus:border-mustard-deep"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">প্রশ্নের সংখ্যা</span>
              <input
                type="number"
                min={1}
                max={pool.length}
                value={count}
                onChange={(e) => setCount(Number(e.target.value) || 1)}
                className="mt-1 w-28 border border-line bg-cream-2 px-3 py-2 font-mono outline-none focus:border-mustard-deep"
              />
            </label>
            <button
              type="button"
              onClick={start}
              className="rounded-md bg-mustard px-6 py-2.5 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
            >
              টেস্ট শুরু করো →
            </button>
          </div>
        </>
      )}

      {phase !== "setup" && (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-3 border border-line bg-cream-2 px-4 py-2.5">
            <span className="mono text-lg font-bold">
              {phase === "running" ? mmss(left) : mmss(usedSec)}
            </span>
            <span className="text-sm text-navy/70">
              {phase === "running"
                ? `বাকি সময় · উত্তর দিয়েছো ${bnDigits(Object.keys(picked).length)}/${bnDigits(items.length)}টি`
                : `লেগেছে ${bnDigits(Math.floor(usedSec / 60))} মিনিট ${bnDigits(usedSec % 60)} সেকেন্ড · টার্গেট ছিল ${bnDigits(Math.round(totalSec.current / 60))} মিনিট`}
            </span>
            {phase === "running" && (
              <button
                type="button"
                onClick={finish}
                className="ml-auto rounded-md bg-navy px-4 py-1.5 text-sm font-bold text-cream hover:bg-navy-2"
              >
                জমা দাও
              </button>
            )}
          </div>

          <div className="mt-4 space-y-4">
            {items.map((it, i) => {
              const p = picked[i];
              const graded = phase === "done";
              return (
                <div key={it.id} className="border border-line bg-cream-2/40 p-4">
                  <p className="font-semibold leading-relaxed">
                    {bnDigits(i + 1)}. {it.question}
                    {it.provenance && (
                      <span className="ml-2 text-xs font-semibold text-navy/50">
                        ({it.provenance})
                      </span>
                    )}
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {it.options.map((op, j) => {
                      const isPicked = p === j;
                      const isRight = it.answerIndex === j;
                      let cls = "border-line bg-white hover:bg-mustard/25";
                      if (!graded && isPicked)
                        cls = "border-mustard-deep bg-mustard/25 font-bold";
                      if (graded && isRight)
                        cls = "border-mustard bg-mustard/25 font-bold";
                      else if (graded && isPicked)
                        cls = "border-redpen bg-redpen/10";
                      return (
                        <button
                          key={j}
                          type="button"
                          disabled={graded}
                          onClick={() =>
                            setPicked((prev) => ({ ...prev, [i]: j }))
                          }
                          className={`rounded-md border px-3 py-2 text-left text-sm font-medium ${cls} ${graded ? "cursor-default" : ""}`}
                        >
                          {["ক", "খ", "গ", "ঘ"][j]}. {op}
                        </button>
                      );
                    })}
                  </div>
                  {graded && (
                    <div className="mt-2 text-sm leading-relaxed">
                      <p
                        className={
                          p === it.answerIndex
                            ? "font-semibold text-mustard-deep"
                            : "font-semibold text-redpen"
                        }
                      >
                        {p === undefined
                          ? "— উত্তর দাওনি।"
                          : p === it.answerIndex
                            ? "✓ ঠিক হয়েছে।"
                            : "✗ হয়নি।"}{" "}
                        <span className="font-normal text-navy/80">
                          {it.solution}
                        </span>{" "}
                        <Link
                          href={it.relatedHref}
                          className="annot underline-offset-4 hover:underline"
                        >
                          নোটে দেখো → {it.relatedLabel}
                        </Link>
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {phase === "done" && (
            <div className="mt-5 border border-ink bg-navy p-5 text-cream">
              <p className="text-lg font-bold">
                তোমার স্কোর:{" "}
                <span className="mono text-mustard">
                  {bnDigits(score)} / {bnDigits(items.length)}
                </span>{" "}
                ({bnDigits(pct)}%)
              </p>
              <p className="mt-1 text-sm text-cream/80">
                যেগুলো ভুল হলো, প্রতিটার নিচে "নোটে দেখো" লিংক ধরে ওই অংশটা
                আবার পড়ে নাও — তারপর আবার টেস্ট দাও।
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <CardButtons
                  label="ফলের কার্ড বানাও"
                  filename="kinetics-ch5-test.png"
                  spec={{
                    headline: "অধ্যায় টেস্টের ফল",
                    lines: [
                      "অধ্যায় ৫ · কাজ, শক্তি ও ক্ষমতা",
                      `স্কোর: ${score}/${items.length} (${pct}%)`,
                      `সময় লেগেছে: ${Math.floor(usedSec / 60)} মিনিট ${usedSec % 60} সেকেন্ড`,
                    ],
                    studentName: name || undefined,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setPhase("setup")}
                  className="rounded-md border border-cream/50 px-4 py-1.5 text-sm font-semibold hover:border-mustard hover:text-mustard"
                >
                  আবার টেস্ট দাও
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
