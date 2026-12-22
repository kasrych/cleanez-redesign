"use client";

import { ReactNode, useEffect, useRef } from "react";

type HeroMediaProps = {
  children?: ReactNode;
  overlayContent?: ReactNode;
  className?: string;
};

type BreakpointPreset = {
  /** Resting center X as a fraction of container width (0–1) */
  restX: number;
  /** Resting center Y as a fraction of container height (0–1) */
  restY: number;
  /** Circle cutout radius in pixels */
  radius: number;
  /** Ambient drift amplitude X as a fraction of container width (touch/mobile) */
  driftX: number;
  /** Ambient drift amplitude Y as a fraction of container height (touch/mobile) */
  driftY: number;
};

const PRESETS: Record<"mobile" | "tablet" | "desktop", BreakpointPreset> = {
  // Figma Desktop (1280x1000): ellipse 225x225 at (580.5, 116.25) -> center (54.14%, 22.88%)
  desktop: {
    restX: 0.5414,
    restY: 0.2288,
    radius: 112.5,
    driftX: 0.08,
    driftY: 0.06,
  },
  // Figma Tablet (1279x700): ellipse 124.34x124.34 at (874.83, 75.94) -> center (73.26%, 19.73%)
  tablet: {
    restX: 0.7326,
    restY: 0.1973,
    radius: 62,
    driftX: 0.07,
    driftY: 0.06,
  },
  // Figma Mobile (767x800): ellipse 90x90 at (636, 93) -> clamped comfortably inside narrow viewports
  mobile: {
    restX: 0.78,
    restY: 0.19,
    radius: 45,
    driftX: 0.09,
    driftY: 0.05,
  },
};

const LERP_FACTOR = 0.12;
const AMBIENT_CYCLE_X_MS = 11000;
const AMBIENT_CYCLE_Y_MS = 13000;

function getPresetForWidth(width: number): BreakpointPreset {
  if (width >= 1024) return PRESETS.desktop;
  if (width >= 768) return PRESETS.tablet;
  return PRESETS.mobile;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export default function HeroMedia({
  children,
  overlayContent,
  className = "",
}: HeroMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    let rafId: number | null = null;
    let isHovering = false;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 700;
    let preset = getPresetForWidth(window.innerWidth);

    const getRestCoords = () => {
      const margin = preset.radius + 8;
      const rx = clamp(
        width * preset.restX,
        margin,
        Math.max(margin, width - margin)
      );
      const ry = clamp(
        height * preset.restY,
        margin,
        Math.max(margin, height - margin)
      );
      return { rx, ry };
    };

    const applySpot = (x: number, y: number, r: number) => {
      container.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      container.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
      container.style.setProperty("--spot-r", `${r}px`);

      const rect = container.getBoundingClientRect();
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty("--hero-spot-vx", `${(rect.left + x).toFixed(1)}px`);
      rootStyle.setProperty("--hero-spot-vy", `${(rect.top + y).toFixed(1)}px`);
      rootStyle.setProperty("--hero-spot-r", `${r}px`);
    };

    const shouldUseAmbientDrift = () =>
      !reducedMotionQuery.matches &&
      (window.innerWidth < 768 || !finePointerQuery.matches);

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      if (reducedMotionQuery.matches) {
        const { rx, ry } = getRestCoords();
        currentX = rx;
        currentY = ry;
        applySpot(rx, ry, preset.radius);
        rafId = null;
        return;
      }

      if (shouldUseAmbientDrift()) {
        const { rx, ry } = getRestCoords();
        const margin = preset.radius + 8;
        const driftX =
          Math.sin((now / AMBIENT_CYCLE_X_MS) * Math.PI * 2) *
          width *
          preset.driftX;
        const driftY =
          Math.cos((now / AMBIENT_CYCLE_Y_MS) * Math.PI * 2) *
          height *
          preset.driftY;

        currentX = clamp(rx + driftX, margin, Math.max(margin, width - margin));
        currentY = clamp(
          ry + driftY,
          margin,
          Math.max(margin, height - margin)
        );
        applySpot(currentX, currentY, preset.radius);
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Desktop / fine-pointer smooth lerp toward cursor or resting position
      currentX += (targetX - currentX) * LERP_FACTOR;
      currentY += (targetY - currentY) * LERP_FACTOR;
      applySpot(currentX, currentY, preset.radius);

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);

      if (isHovering || dx > 0.25 || dy > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        applySpot(currentX, currentY, preset.radius);
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const syncDimensions = (snapToRest: boolean) => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 700;
      preset = getPresetForWidth(window.innerWidth);
      const { rx, ry } = getRestCoords();

      if (snapToRest || !isHovering) {
        targetX = rx;
        targetY = ry;
      }

      if (snapToRest || reducedMotionQuery.matches) {
        currentX = rx;
        currentY = ry;
        applySpot(rx, ry, preset.radius);
      }

      stopLoop();
      if (shouldUseAmbientDrift()) {
        ensureLoop();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotionQuery.matches || shouldUseAmbientDrift()) return;
      const rect = container.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside) {
        isHovering = true;
        targetX = event.clientX - rect.left;
        targetY = event.clientY - rect.top;
        ensureLoop();
      } else if (isHovering) {
        isHovering = false;
        const { rx, ry } = getRestCoords();
        targetX = rx;
        targetY = ry;
        ensureLoop();
      }
    };

    const handleWindowLeave = () => {
      if (reducedMotionQuery.matches || shouldUseAmbientDrift() || !isHovering) {
        return;
      }
      isHovering = false;
      const { rx, ry } = getRestCoords();
      targetX = rx;
      targetY = ry;
      ensureLoop();
    };

    const handleScroll = () => {
      applySpot(currentX, currentY, preset.radius);
    };

    const handleResize = () => syncDimensions(false);
    const handleMediaChange = () => syncDimensions(true);

    syncDimensions(true);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleWindowLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    reducedMotionQuery.addEventListener("change", handleMediaChange);
    finePointerQuery.addEventListener("change", handleMediaChange);

    return () => {
      stopLoop();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleWindowLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      reducedMotionQuery.removeEventListener("change", handleMediaChange);
      finePointerQuery.removeEventListener("change", handleMediaChange);
      document.documentElement.style.setProperty("--hero-spot-r", "0px");
      document.documentElement.style.removeProperty("--hero-spot-vx");
      document.documentElement.style.removeProperty("--hero-spot-vy");
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative flex w-full flex-col overflow-hidden ${className}`}
      style={
        {
          "--spot-x": "54.14%",
          "--spot-y": "22.88%",
          "--spot-r": "112.5px",
        } as React.CSSProperties
      }
    >
      {/* Art-directed responsive hero photography (LCP-optimized) */}
      <picture className="pointer-events-none absolute inset-0 z-0 block h-full w-full">
        <source
          media="(min-width: 1024px)"
          srcSet="/images/hero/hero-desktop.webp"
        />
        <source
          media="(min-width: 768px)"
          srcSet="/images/hero/hero-tablet.webp"
        />
        <img
          src="/images/hero/hero-mobile.webp"
          alt="CleanEZ professional cleaners resetting a sunlit living room"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </picture>

      {/* Dark gradient overlay with circular spotlight cutout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          backgroundImage: [
            "linear-gradient(135deg, color-mix(in srgb, var(--primitive-brand-mint-950) 60%, transparent) 0%, transparent 72%)",
            "radial-gradient(ellipse 85% 95% at 73% 39%, transparent 0%, color-mix(in srgb, var(--primitive-brand-mint-950) 15%, transparent) 25%, color-mix(in srgb, var(--primitive-brand-mint-950) 45%, transparent) 55%, color-mix(in srgb, var(--primitive-brand-mint-950) 60%, transparent) 100%)",
          ].join(", "),
          maskImage:
            "radial-gradient(circle var(--spot-r) at var(--spot-x) var(--spot-y), transparent 0%, transparent 98%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(circle var(--spot-r) at var(--spot-x) var(--spot-y), transparent 0%, transparent 98%, black 100%)",
        }}
      />

      {/* Composable foreground slot for Hero copy, CTA, and AverageRating */}
      {children && (
        <div className="relative z-10 flex w-full flex-1 flex-col">
          {children}
        </div>
      )}

      {/* Synchronized clipped overlay layer (e.g. navy text reveal inside the spotlight) */}
      {overlayContent && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex h-full w-full flex-col select-none"
          style={{
            clipPath: "circle(var(--spot-r) at var(--spot-x) var(--spot-y))",
          }}
        >
          {overlayContent}
        </div>
      )}
    </div>
  );
}
