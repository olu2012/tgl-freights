import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TGL Freights — UK to Nigeria Cargo Shipping",
  description:
    "Reliable, affordable cargo shipping from the UK to all 36 Nigerian states. Book online, pay securely, track in real time.",
  keywords: "UK Nigeria cargo shipping, freight, TGL Freights, parcel delivery Nigeria",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[var(--font-dm-sans)] bg-[#0a0e1a]">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
