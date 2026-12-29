import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CLINIC_INFO } from "@/data/clinic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingBookingBar from "@/components/FloatingBookingBar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${CLINIC_INFO.name} | Jagatpura, Jaipur`,
  description: `${CLINIC_INFO.fullName} on SKIT College Rd, Jagatpura, Jaipur. Rated ${CLINIC_INFO.rating}★ with ${CLINIC_INFO.reviewCount} Google reviews. Open Mon–Sun, morning & evening slots.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B4F91",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-white text-ink">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <FloatingBookingBar />
      </body>
    </html>
  );
}
