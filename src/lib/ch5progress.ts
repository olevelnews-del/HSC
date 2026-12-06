/**
 * Chapter 5 reading-progress storage contract, shared by the chapter
 * page's ChapterProgress tracker (src/components/ch5tools.tsx, the
 * writer) and the home page's slim progress strip (the reader).
 *
 * The tracker stores the ids of the chapter sections the student has
 * seen in localStorage under CH5_SEEN_KEY; progress % is always
 * seen / CH5_SECTION_IDS.length — the same computation in both places.
 * Keep CH5_SECTION_IDS in sync with PROGRESS_SECTIONS in ch5tools.tsx.
 */
export const CH5_SEEN_KEY = "kinetics-ch5-sections-seen";

export const CH5_SECTION_IDS = [
  "s1",
  "sim-work",
  "s2",
  "s3",
  "s4",
  "sim-spring",
  "s5",
  "sim-energy",
  "s6",
  "s7",
  "sim-power",
  "s8",
  "cq",
  "sanity-check",
  "mcq",
  "chapter-test",
] as const;

export const CH5_TOTAL_SECTIONS = CH5_SECTION_IDS.length;
