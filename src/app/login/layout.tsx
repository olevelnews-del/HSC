import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "লগইন — Kinetics",
  description:
    "Kinetics-এ লগইন — Gmail লগইন শীঘ্রই আসছে। ততদিন ফ্রি ডেমো লগইন ছাড়াই ব্যবহার করা যায়।",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
