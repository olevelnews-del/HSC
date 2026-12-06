import Link from "next/link";
import { chapters1stPaper, bnDigits } from "@/lib/chapters";
import { LockMark } from "@/components/LockedContent";

/**
 * অধ্যায়-মেনু — পুরো ১ম পত্রের অধ্যায় তালিকা, অধ্যায় পেজে বসে।
 * একই তালিকা (src/lib/chapters.ts) থেকে আসে, তাই /physics আর
 * /simulations-এর সঙ্গে কখনো অমিল হবে না।
 * অবস্থা: অধ্যায় ৫ = পুরোটা ফ্রি (খোলা) · অধ্যায় ২ ও ৩ = প্রিমিয়াম
 * (পেজ আছে, মেম্বারশিপে খুলবে) · বাকি = শীঘ্রই আসছে।
 */
export default function ChapterMenu({ current }: { current: number }) {
  return (
    <nav className="border border-line bg-white px-5 py-4">
      <p className="font-display text-lg">অধ্যায় মেনু · ১ম পত্র</p>
      <div className="mt-2">
        {chapters1stPaper.map((c) => {
          const isCurrent = c.no === current;
          const rowCls = `flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm ${
            isCurrent ? "border-l-4 border-l-mustard pl-3 font-bold" : ""
          }`;
          const label = (
            <>
              <span>
                {bnDigits(c.no)} · {c.name}
                {isCurrent && (
                  <span className="annot ml-2 text-sm">← এই অধ্যায়ে আছো</span>
                )}
              </span>
              {c.status === "live" ? (
                <span className="shrink-0 text-xs font-semibold text-mustard-deep">
                  পুরোটা ফ্রি · খোলা
                </span>
              ) : c.status === "premium" ? (
                <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-navy/65">
                  <LockMark className="h-3.5 w-3.5 text-redpen" />
                  প্রিমিয়াম · মেম্বারশিপে খুলবে
                </span>
              ) : (
                <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-navy/55">
                  <LockMark className="h-3.5 w-3.5 text-redpen" />
                  শীঘ্রই আসছে
                </span>
              )}
            </>
          );
          return c.href && !isCurrent ? (
            <Link key={c.no} href={c.href} className={`${rowCls} font-medium hover:text-mustard-deep`}>
              {label}
            </Link>
          ) : (
            <div key={c.no} className={rowCls}>
              {label}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-navy/70">
        অধ্যায় ৫ পুরোটা ফ্রি, সবার জন্য খোলা। অধ্যায় ২ ও ৩ তৈরি — ভূমিকা ও প্রথম
        নোট প্রিভিউ হিসেবে খোলা, বাকিটা মেম্বারশিপে খুলবে।
      </p>
    </nav>
  );
}
