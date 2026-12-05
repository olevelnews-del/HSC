"use client";

import { useState } from "react";
import Link from "next/link";

const districts = [
  "ঢাকা", "চট্টগ্রাম", "খুলনা", "রাজশাহী", "বরিশাল", "সিলেট",
  "রংপুর", "ময়মনসিংহ", "কুমিল্লা", "নারায়ণগঞ্জ", "গাজীপুর", "অন্যান্য",
];

export default function LoginPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    school: "",
    district: "ঢাকা",
    examYear: "2027",
  });

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm({ ...form, [k]: e.target.value });

  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-center text-2xl font-bold sm:text-3xl">
        Kinetics-এ স্বাগতম
      </h1>
      <p className="mt-2 text-center leading-relaxed text-navy/70">
        {step === 1
          ? "ধাপ ১: প্রথমে তোমার তথ্য দাও।"
          : "ধাপ ২: এবার Gmail দিয়ে লগইন করো।"}
      </p>

      {step === 1 ? (
        <form
          className="mt-8 space-y-4 rounded-3xl bg-white p-6 shadow ring-1 ring-navy/10"
          onSubmit={(e) => {
            e.preventDefault();
            setStep(2);
          }}
        >
          <label className="block">
            <span className="text-sm font-semibold">তোমার নাম</span>
            <input
              required value={form.name} onChange={set("name")}
              placeholder="যেমন: মো. রাফি হাসান"
              className="mt-1 w-full rounded-xl border border-navy/20 bg-cream px-4 py-2.5 outline-none focus:border-mustard-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">স্কুল / কলেজের নাম</span>
            <input
              required value={form.school} onChange={set("school")}
              placeholder="তোমার প্রতিষ্ঠানের নাম"
              className="mt-1 w-full rounded-xl border border-navy/20 bg-cream px-4 py-2.5 outline-none focus:border-mustard-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">জেলা</span>
            <select
              value={form.district} onChange={set("district")}
              className="mt-1 w-full rounded-xl border border-navy/20 bg-cream px-4 py-2.5 outline-none focus:border-mustard-2"
            >
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold">HSC পরীক্ষার বছর</span>
            <select
              value={form.examYear} onChange={set("examYear")}
              className="mt-1 w-full rounded-xl border border-navy/20 bg-cream px-4 py-2.5 outline-none focus:border-mustard-2"
            >
              {["2026", "2027", "2028"].map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-navy px-5 py-3 font-bold text-cream hover:bg-navy-2"
          >
            জমা দাও — পরের ধাপে যাও
          </button>
        </form>
      ) : (
        <div className="mt-8 rounded-3xl bg-white p-6 text-center shadow ring-1 ring-navy/10">
          <p className="leading-relaxed">
            ধন্যবাদ, <b>{form.name}</b>! তোমার তথ্য পাওয়া গেছে
            ({form.school}, {form.district} · HSC {form.examYear})।
          </p>
          <button
            disabled
            className="mt-5 w-full cursor-not-allowed rounded-full bg-navy/30 px-5 py-3 font-bold text-white"
          >
            Gmail দিয়ে লগইন করো — শীঘ্রই আসছে
          </button>
          <p className="mt-3 text-sm leading-relaxed text-navy/65">
            Gmail লগইন খুব শীঘ্রই সক্রিয় করা হবে। ততদিন{" "}
            <Link href="/demo" className="font-semibold text-mustard-2 underline">
              ফ্রি ডেমো
            </Link>{" "}
            ব্যবহার করে দেখো — লগইন ছাড়াই চালানো যায়।
          </p>
          <button
            onClick={() => setStep(1)}
            className="mt-4 text-sm font-semibold text-navy/60 underline"
          >
            ← তথ্য ঠিক করো
          </button>
        </div>
      )}
    </section>
  );
}
