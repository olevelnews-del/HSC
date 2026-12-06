import Link from "next/link";
import AtomMark from "@/components/AtomMark";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "হোম" },
  { href: "/subjects", label: "বিষয়সমূহ" },
  { href: "/simulations", label: "সিমুলেশন" },
  { href: "/membership", label: "মেম্বারশিপ" },
  { href: "/contact", label: "যোগাযোগ" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-2 bg-navy text-cream">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl leading-none">
          <AtomMark />
          <span className="red-underline font-display tracking-wide">
            Kinetics
          </span>
        </Link>
        <span className="mono hidden text-xs text-cream/60 sm:inline">
          HSC 2027
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:text-base">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-mustard">
              {l.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="rounded-md border border-cream/40 px-3 py-1 hover:border-mustard hover:text-mustard"
          >
            লগইন
          </Link>
          <ThemeToggle className="px-1 py-1 hover:text-mustard" />
          <Link
            href="/simulations"
            className="rounded-md bg-mustard px-4 py-1.5 font-semibold text-navy hover:bg-mustard-deep hover:text-cream"
          >
            সিমুলেশন দেখো
          </Link>
        </div>
      </nav>
    </header>
  );
}
