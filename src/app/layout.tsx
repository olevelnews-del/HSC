import type { Metadata } from "next";
import { Hind_Siliguri, Tiro_Bangla, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
});

const tiroBangla = Tiro_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-tiro",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "Kinetics — HSC 2027 | সিমুলেশনে বুঝে পড়ো",
  description:
    "HSC বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য Kinetics — বইয়ের ধারণা interactive simulation-এ নিজে পরীক্ষা করে শেখো। CQ-কেন্দ্রিক অনুশীলন, অধ্যায়ভিত্তিক notes ও board question-এর সমাধান।",
};

/* Runs before first paint: applies the saved theme (or the device's
   prefers-color-scheme on a first visit) as a `.dark` class on <html>,
   so there is never a flash of the wrong theme. Keep in sync with
   ThemeToggle.tsx (same localStorage key, same class). */
const themeScript = `(function(){try{var t=localStorage.getItem("kinetics-theme");if(t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${hindSiliguri.variable} ${tiroBangla.variable} ${plexMono.variable} flex min-h-screen flex-col`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
