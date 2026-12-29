"use client";

import { useEffect, useRef } from "react";
import { Broom, Clock, MapPin, Receipt } from "@phosphor-icons/react";
import HowItWorksCard from "@/components/ui/HowItWorksCard";

const STEPS = [
  {
    stepNumber: "01",
    stepLabel: "Space & Service",
    title: "Customize Clean",
    description:
      "Pick service, floor area, and add-ons to see your live price and crew size.",
    Icon: Broom,
    desktopStaggerClass: "lg:mt-0",
    mobileDeckClass: "max-md:top-0 max-md:z-10",
    desktopRange: [0.0, 0.22] as const,
    mobileRange: null,
  },
  {
    stepNumber: "02",
    stepLabel: "Date & Time",
    title: "Schedule Your Visit",
    description:
      "Choose a date up to 6 months ahead and select your preferred arrival time.",
    Icon: Clock,
    desktopStaggerClass: "lg:mt-[var(--how-it-works-card-2-pt)]",
    mobileDeckClass: "max-md:top-[56px] max-md:z-20",
    desktopRange: [0.2, 0.42] as const,
    mobileRange: [0.05, 0.3] as const,
  },
  {
    stepNumber: "03",
    stepLabel: "Contact & Address",
    title: "Add Your Details",
    description:
      "Add your location and property access notes so our crew arrives prepared.",
    Icon: MapPin,
    desktopStaggerClass: "lg:mt-[var(--how-it-works-card-3-pt)]",
    mobileDeckClass: "max-md:top-[112px] max-md:z-30",
    desktopRange: [0.4, 0.62] as const,
    mobileRange: [0.3, 0.55] as const,
  },
  {
    stepNumber: "04",
    stepLabel: "Summary & Deposit",
    title: "Review & Reserve",
    description:
      "Review your booking, pay a 50% deposit to reserve, and settle the rest after.",
    Icon: Receipt,
    desktopStaggerClass: "lg:mt-[var(--how-it-works-card-4-pt)]",
    mobileDeckClass:
      "max-md:relative max-md:mt-[168px] max-md:z-40 motion-reduce:max-md:mt-0",
    desktopRange: [0.6, 0.82] as const,
    mobileRange: [0.55, 0.8] as const,
  },
] as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let rafId: number | null = null;

    const resetCardsToStatic = () => {
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.opacity = "";
      });
    };

    const updateCards = () => {
      rafId = null;

      if (reducedMotionQuery.matches) {
        resetCardsToStatic();
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const scrollableDistance = rect.height - viewportHeight;
      const progress =
        scrollableDistance > 0
          ? clamp(-rect.top / scrollableDistance, 0, 1)
          : 1;

      const isMobile = window.innerWidth < 768;

      STEPS.forEach((step, index) => {
        const el = cardRefs.current[index];
        if (!el) return;

        if (isMobile) {
          if (!step.mobileRange) {
            // Card 1 rests visible at top: 0 immediately
            el.style.transform = "translate3d(0, 0, 0)";
            el.style.opacity = "1";
            return;
          }

          const [start, end] = step.mobileRange;
          const local = clamp((progress - start) / (end - start), 0, 1);
          const eased = easeOutCubic(local);
          const translateY = (1 - eased) * viewportHeight;

          el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
          el.style.opacity = local > 0 ? "1" : "0";
          return;
        }

        // Tablet & Desktop: sequential upward scrub (64px -> 0px, opacity 0 -> 1)
        const [start, end] = step.desktopRange;
        const local = clamp((progress - start) / (end - start), 0, 1);
        const eased = easeOutCubic(local);
        const translateY = (1 - eased) * 64;

        el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        el.style.opacity = eased.toFixed(3);
      });
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    reducedMotionQuery.addEventListener("change", scheduleUpdate);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotionQuery.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 w-full overflow-x-clip bg-surface-primary-mint"
    >
      {/* Tall Scroll Runway (collapses to normal flow under prefers-reduced-motion) */}
      <div className="mt-0 h-[320vh] pt-0 md:h-[260vh] motion-reduce:h-auto">
        {/* Sticky Viewport Stage (mobile hugs content with exact 20px bottom padding) */}
        <div className="sticky top-0 flex w-full flex-col justify-start pt-[var(--padding-vertical)] pb-[var(--space-20)] md:min-h-[100dvh] md:justify-center md:py-[var(--padding-vertical)] motion-reduce:static motion-reduce:min-h-0 motion-reduce:pt-[var(--padding-vertical)] motion-reduce:pb-[var(--space-20)] motion-reduce:md:py-[var(--padding-vertical)]">
          <div className="mx-auto mt-0 flex w-full max-w-[1679px] flex-col gap-[var(--space-20)] px-[var(--padding-horizontal)] pt-0 md:gap-[var(--space-40)]">
            {/* Section Introduction */}
            <div className="mt-0 flex w-full flex-col items-start gap-[var(--section-intro-gap)] pt-0">
              <div className="flex items-center gap-[var(--space-8)] pt-0 md:py-[var(--space-4)]">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-text-accent"
                />
                <span className="type-body-tiny font-bold uppercase text-text-accent">
                  HOW IT WORKS
                </span>
              </div>

              <h2
                id="how-it-works-heading"
                className="type-h1 w-full text-text-primary"
              >
                <span className="whitespace-nowrap">Four steps to</span>{" "}
                <span className="whitespace-nowrap">
                  a{" "}
                  <span className="text-text-accent-on-primary">
                    fresh start
                  </span>
                </span>
              </h2>
            </div>

            {/* Cards Stage: Mobile overlapping deck (hugs Card 4) | Tablet 2x2 aligned | Desktop 4-col staggered hugging */}
            <div className="relative w-full md:grid md:grid-cols-2 md:items-stretch md:gap-[var(--space-20)] lg:grid-cols-4 lg:items-start motion-reduce:flex motion-reduce:flex-col motion-reduce:gap-[var(--space-16)] motion-reduce:md:grid">
              {STEPS.map((step, index) => {
                const StepIcon = step.Icon;
                const isLastMobileCard = index === STEPS.length - 1;
                return (
                  <div
                    key={step.stepNumber}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={[
                      "w-full will-change-transform motion-reduce:will-change-auto motion-reduce:max-md:static motion-reduce:max-md:top-auto",
                      isLastMobileCard
                        ? ""
                        : "max-md:absolute max-md:inset-x-0",
                      step.mobileDeckClass,
                      step.desktopStaggerClass,
                    ].join(" ")}
                  >
                    <HowItWorksCard
                      stepNumber={step.stepNumber}
                      stepLabel={step.stepLabel}
                      icon={
                        <StepIcon
                          size={24}
                          weight="regular"
                          aria-hidden="true"
                        />
                      }
                      title={step.title}
                      description={step.description}
                      className="md:h-full lg:h-auto max-md:border max-md:border-border-primary max-md:shadow-sm"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
