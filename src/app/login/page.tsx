"use client";

import { useState } from "react";
import Link from "next/link";

const districts = [
  "ঢাকা",
  "চট্টগ্রাম",
  "খুলনা",
  "রাজশাহী",
  "বরিশাল",
  "সিলেট",
  "রংপুর",
  "ময়মনসিংহ",
  "কুমিল্লা",
  "নারায়ণগঞ্জ",
  "গাজীপুর",
  "অন্যান্য",
];

export default function LoginPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    school: "",
    district: "ঢাকা",
    examYear: "2027",
  });

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value });

  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-2xl sm:text-3xl">
        Kinetics-এ স্বাগতম
      </h1>
      <p className="mt-2 leading-relaxed text-navy/70">
        {step === 1
          ? "ধাপ ১: প্রথমে তোমার তথ্য দাও।"
          : "ধাপ ২: এবার Gmail দিয়ে লগইন করো।"}
      </p>

      {step === 1 ? (
        <form
          className="mt-8 space-y-4 rounded-md border border-line bg-white p-6"
          onSubmit={(e) => {
            e.preventDefault();
            setStep(2);
          }}
        >
          <label className="block">
            <span className="text-sm font-semibold">তোমার নাম</span>
            <input
              required
              maxLength={80}
              value={form.name}
              onChange={set("name")}
              placeholder="যেমন: মো. রাফি হাসান"
              className="mt-1 w-full rounded-md border border-line bg-cream px-4 py-2.5 outline-none focus:border-mustard-deep"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">স্কুল / কলেজের নাম</span>
            <input
              required
              maxLength={120}
              value={form.school}
              onChange={set("school")}
              placeholder="তোমার প্রতিষ্ঠানের নাম"
              className="mt-1 w-full rounded-md border border-line bg-cream px-4 py-2.5 outline-none focus:border-mustard-deep"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">জেলা</span>
            <select
              value={form.district}
              onChange={set("district")}
              className="mt-1 w-full rounded-md border border-line bg-cream px-4 py-2.5 outline-none focus:border-mustard-deep"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold">HSC পরীক্ষার বছর</span>
            <select
              value={form.examYear}
              onChange={set("examYear")}
              className="mt-1 w-full rounded-md border border-line bg-cream px-4 py-2.5 outline-none focus:border-mustard-deep"
            >
              {["2026", "2027", "2028"].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="w-full rounded-md bg-navy px-5 py-3 font-bold text-cream hover:bg-navy-2"
          >
            জমা দাও — পরের ধাপে যাও
          </button>
          <p className="text-sm leading-relaxed text-navy/65">
            সৎ করে বলছি: লগইন এখনো সক্রিয় হয়নি, তাই এই তথ্য আপাতত কোথাও
            পাঠানো বা সংরক্ষণ করা হচ্ছে না — পেজটা বন্ধ করলেই মুছে যাবে। Gmail
            লগইন চালু হলে তখনই তথ্য সংরক্ষণ করা হবে।
          </p>
        </form>
      ) : (
        <div className="mt-8 rounded-md border border-line bg-white p-6">
          <p className="leading-relaxed">
            ধন্যবাদ, <b>{form.name}</b>! তুমি যে তথ্য দিয়েছো ({form.school},{" "}
            {form.district} · HSC {form.examYear}) — তা শুধু এই পেজেই দেখানো
            হচ্ছে; কোথাও পাঠানো বা সংরক্ষণ করা হয়নি, কারণ লগইন এখনো চালু হয়নি।
          </p>
          <button
            disabled
            className="mt-5 w-full cursor-not-allowed rounded-md bg-navy/30 px-5 py-3 font-bold text-white"
          >
            Gmail দিয়ে লগইন করো — শীঘ্রই আসছে
          </button>
          <p className="mt-3 text-sm leading-relaxed text-navy/65">
            Gmail লগইন খুব শীঘ্রই সক্রিয় করা হবে। ততদিন{" "}
            <Link
              href="/demo"
              className="font-semibold text-mustard-deep underline underline-offset-4"
            >
              অধ্যায় ৫ — পুরোটা ফ্রি
            </Link>{" "}
            ব্যবহার করে দেখো — লগইন লাগবে না, প্রথমবার শুধু নাম, স্কুল আর
            মোবাইল নম্বরটা দিলেই অধ্যায়টা খুলে যাবে।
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
