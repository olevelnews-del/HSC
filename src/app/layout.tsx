import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kinetics — HSC 2027 | সিমুলেশনে বুঝে পড়ো",
  description:
    "HSC বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য Kinetics — বইয়ের ধারণা interactive simulation-এ নিজে পরীক্ষা করে শেখো। CQ-কেন্দ্রিক অনুশীলন, অধ্যায়ভিত্তিক notes ও board question-এর সমাধান।",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body className={`${hindSiliguri.className} flex min-h-screen flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
