import HeroMedia from "@/components/sections/HeroMedia";
import ArrowButton from "@/components/ui/ArrowButton";
import AverageRating from "@/components/ui/AverageRating";

const HERO_HEADLINE = "Clean your space, the easy way.";
const HERO_BODY =
  "Book background-checked, top-rated cleaners for your home, office, or commercial space with real-time pricing and zero hassle.";

function HeroContent({ variant }: { variant: "base" | "navy" }) {
  const isNavy = variant === "navy";
  const textColor = isNavy ? "text-text-primary" : "text-text-on-primary";

  return (
    <div className="mx-auto flex w-full max-w-[1679px] flex-1 flex-col gap-[var(--space-40)] px-[var(--padding-horizontal)] pt-[var(--space-120)] pb-[var(--space-24)] md:pb-[var(--space-40)] lg:justify-between lg:gap-0 lg:pb-[var(--space-80)]">
      {/* Body Copy (below CTA on mobile/tablet; top-left on desktop) */}
      <p
        className={`type-body-regular order-2 max-w-[366px] lg:order-1 lg:max-w-[280px] ${textColor}`}
      >
        {HERO_BODY}
      </p>

      {/* Bottom Row on Desktop; transparent via display:contents on mobile/tablet */}
      <div className="contents lg:order-2 lg:flex lg:w-full lg:items-end lg:justify-between lg:gap-[var(--space-32)]">
        {/* Headline + Primary CTA (top on mobile/tablet; bottom-left on desktop) */}
        <div className="order-1 flex w-full max-w-[366px] flex-col items-start gap-[var(--space-24)] lg:order-none lg:max-w-[575px]">
          {isNavy ? (
            <p className={`type-display ${textColor}`}>{HERO_HEADLINE}</p>
          ) : (
            <h1 id="hero-heading" className={`type-display ${textColor}`}>
              {HERO_HEADLINE}
            </h1>
          )}

          {isNavy ? (
            <ArrowButton asDiv inverted variant="brand" size="lg">
              Explore Services
            </ArrowButton>
          ) : (
            <ArrowButton
              href="#services"
              variant="brand"
              size="lg"
              className="focus-visible:outline-border-on-primary"
            >
              Explore Services
            </ArrowButton>
          )}
        </div>

        {/* Social Proof Card (invisible placeholder in navy overlay to lock alignment) */}
        <AverageRating
          className={`order-3 mt-auto lg:order-none lg:mt-0 ${
            isNavy ? "invisible" : ""
          }`}
        />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="w-full">
      <HeroMedia
        className="min-h-[680px] md:min-h-[700px] lg:min-h-[800px]"
        overlayContent={<HeroContent variant="navy" />}
      >
        <HeroContent variant="base" />
      </HeroMedia>
    </section>
  );
}
