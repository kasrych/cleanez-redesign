import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import HeroMedia from "@/components/sections/HeroMedia";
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
        className={`order-2 max-w-[366px] font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] lg:order-1 lg:max-w-[280px] ${textColor}`}
      >
        {HERO_BODY}
      </p>

      {/* Bottom Row on Desktop; transparent via display:contents on mobile/tablet */}
      <div className="contents lg:order-2 lg:flex lg:w-full lg:items-end lg:justify-between lg:gap-[var(--space-32)]">
        {/* Headline + Primary CTA (top on mobile/tablet; bottom-left on desktop) */}
        <div className="order-1 flex w-full max-w-[366px] flex-col items-start gap-[var(--space-24)] lg:order-none lg:max-w-[575px]">
          {isNavy ? (
            <p
              className={`font-heading font-normal text-[length:var(--fs-display)] leading-[var(--lh-display)] ${textColor}`}
            >
              {HERO_HEADLINE}
            </p>
          ) : (
            <h1
              id="hero-heading"
              className={`font-heading font-normal text-[length:var(--fs-display)] leading-[var(--lh-display)] ${textColor}`}
            >
              {HERO_HEADLINE}
            </h1>
          )}

          {isNavy ? (
            <div className="inline-flex items-center justify-center gap-[var(--space-8)] rounded-4 bg-button-primary py-[var(--space-4)] pl-[var(--space-16)] pr-[var(--space-4)] font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-subtle-accent-on-primary">
              <span className="whitespace-nowrap">Explore Services</span>
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-4 bg-button-brand text-icon-primary lg:size-10">
                <ArrowRight
                  weight="bold"
                  aria-hidden="true"
                  className="size-4 lg:size-5"
                />
              </span>
            </div>
          ) : (
            <Link
              href="#services"
              className="inline-flex items-center justify-center gap-[var(--space-8)] rounded-4 bg-button-brand py-[var(--space-4)] pl-[var(--space-16)] pr-[var(--space-4)] font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-primary transition-colors duration-200 hover:bg-button-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
            >
              <span className="whitespace-nowrap">Explore Services</span>
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-4 bg-button-primary text-icon-on-primary lg:size-10">
                <ArrowRight
                  weight="bold"
                  aria-hidden="true"
                  className="size-4 lg:size-5"
                />
              </span>
            </Link>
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
