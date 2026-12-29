"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

const CLIP_PATH_VALUE =
  "inset(var(--clip-y) var(--clip-x) var(--clip-y) var(--clip-x) round var(--clip-r))";

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    if (!section || !media) return;

    const mdQuery = window.matchMedia("(min-width: 768px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let rafId: number | null = null;

    const clearClip = () => {
      media.style.clipPath = "none";
      media.style.removeProperty("--clip-x");
      media.style.removeProperty("--clip-y");
      media.style.removeProperty("--clip-r");
    };

    const applyClip = (clipX: number, clipY: number, radius: number) => {
      media.style.clipPath = CLIP_PATH_VALUE;
      media.style.setProperty("--clip-x", `${clipX.toFixed(2)}%`);
      media.style.setProperty("--clip-y", `${clipY.toFixed(2)}%`);
      media.style.setProperty("--clip-r", `${radius.toFixed(1)}px`);
    };

    const updateClip = () => {
      rafId = null;

      if (!mdQuery.matches || reducedMotionQuery.matches) {
        clearClip();
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const scrollableDistance = rect.height - viewportHeight;
      const progress =
        scrollableDistance > 0
          ? clamp(-rect.top / scrollableDistance, 0, 1)
          : 1;

      // Scrub expansion across 0.05 -> 0.80, holding expanded across 0.80 -> 1.00
      const local = clamp((progress - 0.05) / 0.75, 0, 1);
      const eased = easeOutCubic(local);

      const isDesktop = window.innerWidth >= 1024;
      const startX = isDesktop ? 32 : 31.5;
      const startY = isDesktop ? 12.5 : 14;

      applyClip((1 - eased) * startX, (1 - eased) * startY, (1 - eased) * 8);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateClip);
      }
    };

    updateClip();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    mdQuery.addEventListener("change", scheduleUpdate);
    reducedMotionQuery.addEventListener("change", scheduleUpdate);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      mdQuery.removeEventListener("change", scheduleUpdate);
      reducedMotionQuery.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="relative w-full overflow-x-clip bg-surface-brand"
    >
      {/* Scroll Runway on Tablet & Desktop only; normal flow on Mobile */}
      <div className="h-auto md:h-[220vh] motion-reduce:md:h-[100dvh]">
        {/* Full-Viewport Stage (static on Mobile; sticky on Tablet & Desktop) */}
        <div className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-surface-brand md:sticky md:top-0 md:h-[100dvh] motion-reduce:md:static">
          {/* Photo Layer: immediately full-bleed on Mobile; scroll-scrubbed clip-path on md+ */}
          <div
            ref={mediaRef}
            className="pointer-events-none absolute inset-0 z-0 [--clip-r:0px] [--clip-x:0%] [--clip-y:0%] md:[--clip-r:8px] md:[--clip-x:31.5%] md:[--clip-y:14%] lg:[--clip-x:32%] lg:[--clip-y:12.5%] motion-reduce:[clip-path:none!important]"
            style={{
              clipPath: CLIP_PATH_VALUE,
              willChange: "clip-path",
            }}
          >
            <Image
              src="/images/why-choose-us.webp"
              alt="Happy family relaxing together in their spotless living room"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />

            {/* Contrast Scrim: top + bottom on mobile, bottom on tablet/desktop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 md:hidden"
              style={{
                backgroundImage: [
                  "linear-gradient(180deg, color-mix(in srgb, var(--primitive-brand-mint-950) 70%, transparent) 0%, transparent 32%)",
                  "linear-gradient(180deg, transparent 48%, color-mix(in srgb, var(--primitive-brand-mint-950) 70%, transparent) 82%)",
                ].join(", "),
              }}
            />
            <div
              aria-hidden="true"
              className="hidden md:block md:absolute md:inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, transparent 48%, color-mix(in srgb, var(--primitive-brand-mint-950) 70%, transparent) 82%)",
              }}
            />
          </div>

          {/* Overlaid Typography (Constrained to 1679px on Widescreen) */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1679px] flex-1 flex-col items-start justify-between gap-[var(--space-48)] px-[var(--padding-horizontal)] pt-[var(--padding-vertical)] pb-[var(--space-20)] text-left md:justify-end md:gap-[var(--space-24)] md:py-[var(--space-40)] lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--space-48)] lg:py-[var(--space-80)]">
            {/* Headline */}
            <h2
              id="why-choose-us-heading"
              className="type-h1 max-w-[468px] text-text-on-primary"
            >
              Life made easy{" "}
              <span className="text-text-subtle-accent-on-primary">
                with CleanEZ
              </span>
            </h2>

            {/* Supporting Copy + Amber-Accented Callout */}
            <div className="flex w-full max-w-[600px] flex-col gap-[var(--space-16)]">
              <p className="type-body-regular text-text-on-primary">
                Life&rsquo;s too short to spend your rare free time scrubbing
                showers. Between work, family, and trying to squeeze in a little
                fun, your to-do list is already long enough.
              </p>

              <p className="type-body-regular border-l-[3px] border-icon-warning pl-[var(--space-16)] font-bold text-text-on-primary">
                We don&rsquo;t just give you a spotless space. We give you back
                your nights and weekends, so you can focus on the people and
                moments that actually matter.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
