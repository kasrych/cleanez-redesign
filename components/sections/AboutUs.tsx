import Image from "next/image";
import AboutStatCard from "@/components/ui/AboutStatCard";

const STORY_PARAGRAPHS = [
  "When we started CleanEZ in 2024, booking a cleaner in the metro meant choosing between two headaches: messaging five different pages just to get a price quote, or letting a complete stranger into your space and hoping for the best.",
  "Getting a clean room shouldn’t be that complicated. We built CleanEZ so homeowners, tenants, and business owners could see exact rates upfront, pick a time slot online, and know who is showing up at their door.",
  "Today, CleanEZ is a local team of dispatch coordinators and full-time cleaners working across Metro Manila. Whether we are tidying a studio condo or tackling a full warehouse, we bring our own supplies, follow a strict checklist, and do the job right the first time.",
] as const;

export default function AboutUs() {
  return (
    <section
      id="about-us"
      aria-labelledby="about-us-heading"
      className="w-full bg-surface-secondary"
    >
      <div className="mx-auto flex w-full max-w-[1679px] flex-col gap-[var(--space-32)] px-[var(--padding-horizontal)] pt-[var(--space-80)] pb-[var(--padding-vertical)] md:gap-[var(--space-40)] lg:gap-[var(--space-48)] lg:pt-[var(--space-140)]">
        {/* Header Row: Heading (Left on md+) + 3 Story Paragraphs (Right on md+) */}
        <div className="grid w-full grid-cols-1 items-start gap-[var(--space-24)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-[var(--space-40)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-[var(--space-48)] xl:gap-[var(--space-64)]">
          <h1
            id="about-us-heading"
            className="type-h2 w-full text-balance text-text-primary"
          >
            <span className="whitespace-nowrap">Where quality</span>{" "}
            <span className="whitespace-nowrap">cleaning meets</span>{" "}
            <br className="hidden xl:block" />
            <span className="whitespace-nowrap text-text-accent-on-primary">
              genuine care
            </span>
          </h1>

          <div className="flex w-full flex-col gap-[var(--space-16)]">
            {STORY_PARAGRAPHS.map((paragraph) => (
              <p
                key={paragraph}
                className="type-body-regular w-full text-text-body-primary"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Single Responsive 5-Item Bento Grid */}
        <div className="grid w-full grid-cols-1 gap-[var(--space-16)] md:grid-cols-2 md:gap-[var(--space-20)] lg:grid-cols-3 lg:grid-rows-2">
          {/* Item 1: Team Group Photo */}
          <div className="relative order-1 aspect-[4/3] w-full overflow-hidden rounded-12 bg-surface-accent md:col-span-2 md:aspect-[16/10] lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:h-full">
            <Image
              src="/images/about/about-team-portrait.webp"
              alt="CleanEZ cleaning team smiling together in uniform"
              fill
              sizes="(max-width: 1023px) 100vw, 33vw"
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Item 2: 1,200+ Stat Card */}
          <AboutStatCard
            value="1,200+"
            label="spaces cleaned since 2024"
            description="From studio condos and family homes to offices, retail stores, and large warehouses."
            className="order-2 h-full"
          />

          {/* Item 3: 3 Cleaners with Tools Photo */}
          <div className="relative order-5 aspect-[4/3] w-full overflow-hidden rounded-12 bg-surface-accent md:order-3 md:aspect-auto md:h-full md:min-h-[260px]">
            <Image
              src="/images/about/about-team-tools.webp"
              alt="Three CleanEZ cleaners holding cleaning equipment and supplies"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover object-top"
            />
          </div>

          {/* Item 4: Kitchen Cleaning Photo */}
          <div className="relative order-3 aspect-[4/3] w-full overflow-hidden rounded-12 bg-surface-primary md:order-4 md:aspect-auto md:h-full md:min-h-[260px]">
            <Image
              src="/images/gallery/gallery-1.webp"
              alt="CleanEZ crew wiping down a bright modern kitchen"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover object-top"
            />
          </div>

          {/* Item 5: 85% Stat Card */}
          <AboutStatCard
            value="85%"
            label="repeat booking rate"
            description="Most of our first-time bookings turn into regular weekly or monthly clients after just one visit."
            className="order-4 h-full md:order-5"
          />
        </div>
      </div>
    </section>
  );
}
