"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export default function BrandOverview() {
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaEl = mediaRef.current;
    if (!mediaEl) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let rafId: number | null = null;

    const updateInset = () => {
      rafId = null;

      if (reducedMotionQuery.matches) {
        mediaEl.style.setProperty("--media-inset", "0%");
        return;
      }

      const rect = mediaEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;

      // Progress 0 -> 1 as media top travels from bottom of viewport to upper-middle
      const startY = viewportHeight * 0.95;
      const endY = viewportHeight * 0.28;
      const rawProgress = (startY - rect.top) / Math.max(1, startY - endY);
      const easedProgress = easeOutCubic(clamp(rawProgress, 0, 1));

      const maxInset = window.innerWidth < 768 ? 28 : 34;
      const currentInset = (1 - easedProgress) * maxInset;

      mediaEl.style.setProperty("--media-inset", `${currentInset.toFixed(2)}%`);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateInset);
      }
    };

    updateInset();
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
      aria-labelledby="brand-overview-heading"
      className="w-full bg-surface-primary"
    >
      <div className="mx-auto flex w-full max-w-[1679px] flex-col items-center gap-[var(--space-40)] px-[var(--padding-horizontal)] pt-[var(--brand-intro-top-padding)] pb-[var(--padding-vertical)] md:pb-[var(--padding-horizontal)]">
        {/* Intro Copy & CTAs */}
        <div className="flex w-full max-w-[677px] flex-col items-center gap-[var(--space-24)] text-left md:text-center">
          <div className="flex w-full flex-col gap-[var(--space-8)]">
            <h2
              id="brand-overview-heading"
              className="type-h1 w-full text-text-primary"
            >
              Your space, in{" "}
              <span className="text-text-accent-on-primary">good hands</span>
            </h2>
            <p className="type-body-regular w-full text-text-body-primary">
              CleanEZ is a dedicated cleaning team built around consistency and
              care. Every visit follows a structured room-by-room checklist so
              you walk into a space that feels genuinely reset. Watch our crew
              in action, or jump straight to a service.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center justify-center gap-[var(--space-8)]">
            <Button href="/book" variant="primary" size="md">
              Book a Clean
            </Button>
            <Button href="/about" variant="secondary" size="md">
              Meet the Team
            </Button>
          </div>
        </div>

        {/* Scroll-Driven Expanding Video Media */}
        <div
          ref={mediaRef}
          className="h-[var(--brand-intro-media-height)] w-full overflow-hidden rounded-8 bg-surface-brand"
          style={
            {
              "--media-inset": "34%",
              clipPath:
                "inset(0 var(--media-inset) 0 var(--media-inset) round var(--radius-8))",
              willChange: "clip-path",
            } as React.CSSProperties
          }
        >
          <video
            src="/videos/brand-overview.mp4"
            poster="/images/brand-overview-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="CleanEZ cleaning crew in action"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
