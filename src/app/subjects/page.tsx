import type { Metadata } from "next";
import { SectionTitle, SubjectsGrid } from "@/components/Sections";

export const metadata: Metadata = { title: "বিষয়সমূহ — Kinetics" };

export default function SubjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        no="০১"
        label="বিষয়সমূহ"
        title="তোমার HSC-এর বিষয়গুলো"
        sub="বর্তমানে পদার্থবিজ্ঞানের (Physics) সিমুলেশন উপলব্ধ। Chemistry, Higher Mathematics ও Biology পর্যায়ক্রমে যুক্ত হবে — প্রতিটি বিষয়েই একই পদ্ধতি: পড়ো, সিমুলেশনে বদলাও, দেখো, তারপর CQ ও MCQ অনুশীলন করো।"
      />
      <SubjectsGrid />
    </section>
  );
}
