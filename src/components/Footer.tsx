import Link from "next/link";
import AtomMark from "@/components/AtomMark";
import ThemeToggle from "@/components/ThemeToggle";

export default function Footer() {
  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-lg leading-none">
            <AtomMark />
            <span className="red-underline font-display">
              Kinetics
            </span>
          </p>
          <p className="mt-3 text-sm text-cream/80">
            বুঝে পড়ো, নিজেরা পরীক্ষা করে দেখো।
          </p>
          <p className="mt-1 text-sm text-cream/80">
            HSC বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য, সিমুলেশনের সাহায্যে বইয়ের ধারণা
            নিজেরা পরীক্ষা করে শিখো।
          </p>
          <p className="mt-4 text-sm text-cream/85">
            WhatsApp:{" "}
            <a
              href="https://wa.me/8801616200174"
              className="mono text-mustard hover:underline"
              dir="ltr"
            >
              01616200174
            </a>
          </p>
          <p className="mt-2 text-sm">
            <a
              href="https://www.facebook.com/KineticsEducationBD"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-mustard hover:underline"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13.5 21.9v-7.2h2.42l.36-2.8H13.5V10.1c0-.81.23-1.36 1.39-1.36h1.49V6.23c-.26-.03-1.14-.11-2.16-.11-2.14 0-3.6 1.3-3.6 3.7v2.08H8.2v2.8h2.42v7.2a10 10 0 0 0 2.88 0Z" />
              </svg>
              Facebook পেজ
            </a>
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-mustard">পেজসমূহ</p>
          <ul className="space-y-1 text-cream/85">
            <li>
              <Link href="/subjects" className="hover:text-mustard">
                বিষয়সমূহ
              </Link>
            </li>
            <li>
              <Link href="/physics" className="hover:text-mustard">
                পদার্থবিজ্ঞান
              </Link>
            </li>
            <li>
              <Link href="/simulations" className="hover:text-mustard">
                সিমুলেশন
              </Link>
            </li>
            <li>
              <Link href="/demo" className="hover:text-mustard">
                অধ্যায় ৫ — পুরোটা ফ্রি
              </Link>
            </li>
            <li>
              <Link href="/membership" className="hover:text-mustard">
                মেম্বারশিপ
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-mustard">আরও</p>
          <ul className="space-y-1 text-cream/85">
            <li>
              <Link href="/about" className="hover:text-mustard">
                আমাদের সম্পর্কে
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-mustard">
                সাধারণ জিজ্ঞাসা (FAQ)
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-mustard">
                যোগাযোগ
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-mustard">
                লগইন
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cream/15 px-4 py-4 text-xs text-cream/60 sm:px-6">
        <span>© ২০২৬ Kinetics</span>
        <ThemeToggle className="hover:text-mustard" />
        <span>
          সর্বশেষ হালনাগাদ: <span className="mono">ডিসেম্বর ২০২৬</span>
        </span>
      </div>
    </footer>
  );
}
