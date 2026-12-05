import Link from "next/link";

const links = [
  { href: "/", label: "হোম" },
  { href: "/subjects", label: "বিষয়সমূহ" },
  { href: "/simulations", label: "সিমুলেশন" },
  { href: "/membership", label: "মেম্বারশিপ" },
  { href: "/contact", label: "যোগাযোগ" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-navy text-cream shadow-md">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
        <Link href="/" className="text-xl font-bold tracking-wide">
          KINETICS<span className="text-mustard">.</span>
        </Link>
        <div className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:text-base">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-mustard">
              {l.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="rounded-full border border-cream/40 px-3 py-1 hover:border-mustard hover:text-mustard"
          >
            লগইন
          </Link>
          <Link
            href="/simulations"
            className="rounded-full bg-mustard px-4 py-1.5 font-semibold text-navy hover:bg-mustard-2"
          >
            সিমুলেশন দেখো
          </Link>
        </div>
      </nav>
    </header>
  );
}
