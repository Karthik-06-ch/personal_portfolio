import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atelier Digital | Premium Web Development & Design Studio",
  description: "We build bespoke, agency-level high-performance digital experiences and brand websites for premium local businesses. Specialties in Next.js, SEO, speed, and premium UI/UX.",
  openGraph: {
    title: "Atelier Digital | Premium Web Development & Design Studio",
    description: "Bespoke, high-performance agency-level web experiences for local brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#ffffff] selection:bg-[#0070f3] selection:text-white relative bg-radial-grid">
        <div className="noise-overlay" />
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
