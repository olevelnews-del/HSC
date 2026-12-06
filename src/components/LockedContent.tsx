import Link from "next/link";
import {
  isMember,
  MEMBERSHIP_PRICE,
  MEMBERSHIP_REGULAR_PRICE,
} from "@/lib/membership";

/* তালার চিহ্ন — ইমোজি নয়, ছোট inline SVG (ডিজাইন সিস্টেমের নিয়ম)। */
export function LockMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

const bn = (n: number) =>
  String(n).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

/**
 * LockedContent — মেম্বারশিপের পেছনের কনটেন্টের একমাত্র দরজা।
 *
 * মেম্বার হলে children হুবহু যেমন আছে তেমন দেখায়। না হলে children-কে
 * blur করে (পড়া যায় না, সিলেক্ট করা যায় না, ক্লিক করা যায় না) আর
 * তার ওপরে তালা-ওভারলে বসায়: কী খুলবে, কত দাম, কোথায় যেতে হবে।
 *
 * নোট: DESIGN.md-এ "blur" সাধারণত নিষিদ্ধ — সেটা সাজসজ্জার glass/blur-এর
 * জন্য। এখানে blur সাজসজ্জা নয়, তালার কাজ: টাকা না-দেওয়া ছাত্র যাতে
 * লেখা পড়তে না পারে। মালিকের অনুমোদিত পেওয়াল-পরিকল্পনার অংশ হিসেবে
 * শুধু এই একটি জায়গায় blur ব্যবহার করা হয়েছে।
 */
export default function LockedContent({
  children,
  title = "এই অংশ মেম্বারশিপে খুলবে",
}: {
  children: React.ReactNode;
  title?: string;
}) {
  if (isMember()) {
    return <>{children}</>;
  }

  return (
    <div className="relative overflow-hidden rounded-md border border-line bg-white">
      {/* লুকানো প্রিভিউ — blur করা, পড়া/সিলেক্ট/ক্লিক কোনোটাই নয় */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none blur-md"
      >
        {children}
      </div>

      {/* তালা-ওভারলে */}
      <div className="absolute inset-0 flex flex-col items-start justify-center gap-2 border border-line bg-paper/85 p-6">
        <p className="flex items-center gap-2 text-sm font-bold text-ink">
          <LockMark className="h-5 w-5 text-redpen" />
          {title}
        </p>
        <p className="max-w-md text-sm leading-relaxed text-navy/75">
          মেম্বারশিপ নিলে এই অংশ খুলে যাবে — পুরো নোট, Formula Lab,
          সিমুলেশন আর প্রশ্ন ব্যাংক একসঙ্গে।
        </p>
        <p className="mono text-sm">
          <span className="text-navy/50 line-through">
            ৳{bn(MEMBERSHIP_REGULAR_PRICE)}
          </span>{" "}
          <span className="text-lg font-semibold text-mustard-deep">
            ৳{bn(MEMBERSHIP_PRICE)}
          </span>{" "}
          <span className="text-navy/70">এককালীন · পুরো ডিসেম্বর জুড়ে</span>
        </p>
        <Link
          href="/membership"
          className="mt-1 rounded-md bg-mustard px-5 py-2.5 font-bold text-navy hover:bg-mustard-deep hover:text-cream"
        >
          মেম্বারশিপ নাও →
        </Link>
      </div>
    </div>
  );
}
