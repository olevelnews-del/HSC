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
      <div className="mt-8 max-w-md border border-line bg-white p-6">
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
    </section>
  );
}
