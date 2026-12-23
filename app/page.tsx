import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import BrandOverview from "@/components/sections/BrandOverview";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BeforeAfter from "@/components/sections/BeforeAfter";
import CleanEZStandard from "@/components/sections/CleanEZStandard";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <StatsBar />
      <BrandOverview />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <BeforeAfter />
      <CleanEZStandard />
      <Gallery />
      <Testimonials />
      <FAQ />
    </main>
  );
}
