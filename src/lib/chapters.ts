/* পদার্থবিজ্ঞান ১ম পত্র — NCTB অধ্যায় তালিকা (সাইটের /physics পেজের সঙ্গে মিলিয়ে)।
   Shared by the simulation library (/simulations) and the chapter menu on
   the Chapter 5 page, so the list lives in exactly one place. */

export type ChapterStatus = "live" | "premium" | "coming";

export interface PaperChapter {
  no: number; // 1-based chapter number
  name: string; // Bangla name as used across the site
  status: ChapterStatus;
  href?: string; // only for the live chapter
}

export const bnDigits = (n: number | string): string =>
  String(n).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

export const chapters1stPaper: PaperChapter[] = [
  { no: 1, name: "ভৌত জগৎ ও পরিমাপ", status: "coming" },
  {
    no: 2,
    name: "ভেক্টর (Vector)",
    status: "premium",
    href: "/physics/vector",
  },
  {
    no: 3,
    name: "গতিবিদ্যা (Dynamics)",
    status: "premium",
    href: "/physics/dynamics",
  },
  { no: 4, name: "নিউটনীয় বলবিদ্যা", status: "coming" },
  {
    no: 5,
    name: "কাজ, শক্তি ও ক্ষমতা (Work, Power & Energy)",
    status: "live",
    href: "/physics/work-power-energy",
  },
  { no: 6, name: "মহাকর্ষ ও অভিকর্ষ", status: "coming" },
  { no: 7, name: "পদার্থের গাঠনিক ধর্ম", status: "coming" },
  { no: 8, name: "পর্যায়বৃত্ত গতি", status: "coming" },
  { no: 9, name: "তাপ ও গতিতত্ত্ব", status: "coming" },
  { no: 10, name: "স্থির তড়িৎ", status: "coming" },
];

/* Chapter 5's real contents — counted from the chapter page itself:
   8 notes (নোট ১–৮), 4 simulations, 3 CQ practices, 8 MCQ questions. */
export const chapter5Contents =
  "৮টি নোট · ৪টি সিমুলেশন · ৩টি CQ অনুশীলন · ৮টি MCQ";

/* Chapter 3's real contents — counted from the chapter page itself:
   9 notes (নোট ১–৯), 3 simulations, 3 CQ practices, 8 MCQ questions. */
export const chapter3Contents =
  "৯টি নোট · ৩টি সিমুলেশন · ৩টি CQ অনুশীলন · ৮টি MCQ";

/* Chapter 2's real contents — counted from the chapter page itself:
   9 notes (নোট ১–৯), 3 simulations, 3 CQ practices, 8 MCQ questions. */
export const chapter2Contents =
  "৯টি নোট · ৩টি সিমুলেশন · ৩টি CQ অনুশীলন · ৮টি MCQ";
