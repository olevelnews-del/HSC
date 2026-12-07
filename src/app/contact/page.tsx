import type { Metadata } from "next";
import { SectionTitle } from "@/components/Sections";

export const metadata: Metadata = { title: "যোগাযোগ — Kinetics" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <SectionTitle
        no="০১"
        label="যোগাযোগ"
        title="যোগাযোগ"
        sub="প্রশ্ন, মতামত বা মেম্বারশিপ সম্পর্কে জানতে WhatsApp-এ মেসেজ করো।"
      />
      <div className="mt-8 grid items-start gap-4 sm:grid-cols-2">
      <div className="border border-line bg-white p-6">
        <p className="text-sm font-bold text-mustard-deep">WhatsApp</p>
        <p className="mono mt-2 text-2xl font-semibold" dir="ltr">
          01616200174
        </p>
        <a
          href="https://wa.me/8801616200174"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-md bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
        >
          WhatsApp-এ মেসেজ করো
        </a>
        <p className="mt-4 text-sm leading-relaxed text-navy/65">
          কোন অধ্যায়ের সিমুলেশন আগে চাও, বা কোথায় আটকে যাচ্ছ — জানালে আমাদের পরের
          কাজে সেটাই অগ্রাধিকার পাবে।
        </p>
      </div>
      <div className="border border-line bg-white p-6">
        <p className="text-sm font-bold text-mustard-deep">Facebook</p>
        <p className="mt-2 text-2xl font-semibold">Kinetics Education</p>
        <a
          href="https://www.facebook.com/KineticsEducationBD"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 font-bold text-cream hover:bg-navy-2"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 shrink-0"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13.5 21.9v-7.2h2.42l.36-2.8H13.5V10.1c0-.81.23-1.36 1.39-1.36h1.49V6.23c-.26-.03-1.14-.11-2.16-.11-2.14 0-3.6 1.3-3.6 3.7v2.08H8.2v2.8h2.42v7.2a10 10 0 0 0 2.88 0Z" />
          </svg>
          Facebook পেজ
        </a>
      </div>
      </div>
    </section>
  );
}
