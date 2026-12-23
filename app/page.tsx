import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import BrandOverview from "@/components/sections/BrandOverview";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <StatsBar />
      <BrandOverview />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
    </main>
  );
}
