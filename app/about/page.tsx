import type { Metadata } from "next";
import AboutUs from "@/components/sections/AboutUs";
import FAQ from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "About Us — CleanEZ",
  description:
    "Meet the local Metro Manila cleaning team behind CleanEZ. Upfront online pricing, NBI-cleared cleaners, and over 1,200+ spotless spaces since 2024.",
};

export default function AboutPage() {
  return (
    <main className="w-full">
      <AboutUs />
      <FAQ />
    </main>
  );
}
