import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "লগইন — Kinetics",
  description:
    "Kinetics-এ লগইন — Gmail লগইন শীঘ্রই আসছে। ততদিন অধ্যায় ৫ পুরোটা ফ্রি ব্যবহার করা যায় — লগইন লাগবে না, প্রথমবার শুধু নাম, স্কুল আর মোবাইল নম্বরটা দিলেই হবে।",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
