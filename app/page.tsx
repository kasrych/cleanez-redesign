import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import BrandOverview from "@/components/sections/BrandOverview";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <StatsBar />
      <BrandOverview />
    </main>
  );
}
