import type { Metadata } from "next";
import { Zain, Nunito_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const zain = Zain({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-zain",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CleanEZ — Clean your space, the easy way.",
  description:
    "Reliable residential, move-in/move-out, and commercial cleaning across Metro Manila. Upfront online pricing, NBI-cleared cleaners, and all supplies included.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${zain.variable} ${nunitoSans.variable}`}>
      <body className="bg-surface-primary text-text-body-primary font-body antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}