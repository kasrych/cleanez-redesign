"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import ServiceCard from "@/components/ui/ServiceCard";

const SERVICES = [
  {
    title: "Residential Cleaning",
    href: "/services/residential",
    tags: ["Routine Upkeep", "Deep Cleaning", "Residential"],
    description:
      "Come home to a fresh, spotless space every single day. From weekly condo upkeep to full-home deep cleans, we handle kitchens, baths, and living areas with safe supplies.",
    imageSrc: "/images/services/residential.webp",
    imageAlt: "CleanEZ crew cleaning a residential kitchen and living area",
  },
  {
    title: "Move-In / Move-Out Cleaning",
    href: "/services/move-in-move-out",
    tags: ["End-of-Lease", "Post-Renovation", "Turnover"],
    description:
      "Make moving easier with a thorough turnover clean. We tackle stubborn buildup, post-renovation dust, and hidden grime so you can hand over keys or unpack peacefully.",
    imageSrc: "/images/services/move-in-out.webp",
    imageAlt: "CleanEZ crew performing a move-in and move-out turnover clean",
  },
  {
    title: "Commercial Cleaning",
    href: "/services/commercial",
    tags: ["Corporate Offices", "Retail Stores", "Warehouses"],
    description:
      "Keep your business spotless and running smoothly. Our daytime or after-hours teams clean offices, studios, retail stores, and warehouses without disrupting work.",
    imageSrc: "/images/services/commercial.webp",
    imageAlt: "CleanEZ crew cleaning an open-plan commercial office",
  },
] as const;

const CURSOR_LERP = 0.22;

export default function Services() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isCursorVisible, setIsCursorVisible] = useState(false);
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Detect fine-pointer desktop capability once & react to input changes
  useEffect(() => {
    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const syncPointerMode = () => {
      setIsFinePointer(finePointerQuery.matches);
      if (!finePointerQuery.matches) {
        setIsCursorVisible(false);
        setIsHoveringCard(false);
      }
    };

    syncPointerMode();
    finePointerQuery.addEventListener("change", syncPointerMode);
    return () =>
      finePointerQuery.removeEventListener("change", syncPointerMode);
  }, []);

  // Scoped custom circle cursor tracking (rAF-driven, zero per-frame React re-renders)
  useEffect(() => {
    if (!isFinePointer) return;
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let rafId: number | null = null;
    let active = false;
    let hasPosition = false;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const applyTransform = (x: number, y: number) => {
      const cursorEl = cursorRef.current;
      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      if (reducedMotionQuery.matches) {
        currentX = targetX;
        currentY = targetY;
        applyTransform(currentX, currentY);
        rafId = null;
        return;
      }

      currentX += (targetX - currentX) * CURSOR_LERP;
      currentY += (targetY - currentY) * CURSOR_LERP;
      applyTransform(currentX, currentY);

      if (
        Math.abs(targetX - currentX) > 0.2 ||
        Math.abs(targetY - currentY) > 0.2
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyTransform(currentX, currentY);
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const hideCursor = () => {
      active = false;
      hasPosition = false;
      stopLoop();
      setIsCursorVisible(false);
      setIsHoveringCard(false);
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasPosition || reducedMotionQuery.matches) {
        currentX = targetX;
        currentY = targetY;
        hasPosition = true;
        applyTransform(currentX, currentY);
      } else {
        ensureLoop();
      }

      if (!active) {
        active = true;
        setIsCursorVisible(true);
      }

      const targetEl = event.target as HTMLElement | null;
      const overCard = Boolean(targetEl?.closest("[data-service-card]"));
      setIsHoveringCard((prev) => (prev === overCard ? prev : overCard));
    };

    const handleMouseLeave = () => {
      hideCursor();
    };

    const handleScroll = () => {
      if (!active) return;
      const rect = section.getBoundingClientRect();
      const inside =
        targetX >= rect.left &&
        targetX <= rect.right &&
        targetY >= rect.top &&
        targetY <= rect.bottom;

      if (!inside) {
        hideCursor();
      }
    };

    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    section.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      stopLoop();
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isFinePointer]);

  const handleToggleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className={`scroll-mt-24 w-full bg-surface-primary ${
        isFinePointer ? "cursor-none [&_*]:cursor-none" : ""
      }`}
    >
      {/* Scoped Floating Circle Cursor (Fine-Pointer Desktop Only) */}
      {isFinePointer && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 -mt-[26px] -ml-[26px] select-none will-change-transform"
        >
          <div
            className={[
              "flex size-[52px] items-center justify-center rounded-full shadow-xs transition-[transform,opacity,background-color,color] duration-200 ease-out motion-reduce:transition-none",
              isCursorVisible ? "scale-100 opacity-100" : "scale-50 opacity-0",
              isHoveringCard
                ? "bg-button-brand text-text-primary"
                : "bg-button-primary text-text-on-primary",
            ].join(" ")}
          >
            <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
          </div>
        </div>
      )}

      <div className="mx-auto flex w-full max-w-[1679px] flex-col gap-[var(--space-40)] px-[var(--padding-horizontal)] pt-[var(--padding-vertical)] pb-[var(--space-20)] md:py-[var(--padding-vertical)]">
        {/* Section Introduction */}
        <div className="flex w-full flex-col items-start gap-[var(--section-intro-gap)]">
          {/* Eyebrow */}
          <div className="flex items-center gap-[var(--space-8)] py-[var(--space-4)]">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-text-accent"
            />
            <span className="type-body-tiny font-bold uppercase text-text-accent">
              SERVICES
            </span>
          </div>

          {/* Heading & Supporting Copy */}
          <div className="flex w-full flex-col items-start gap-[var(--space-8)]">
            <h2
              id="services-heading"
              className="type-h1 w-full text-text-primary"
            >
              The{" "}
              <span className="text-text-accent-on-primary">right clean</span>{" "}
              for every space
            </h2>
            <p className="type-body-regular max-w-[677px] text-text-body-primary">
              From everyday home upkeep to stress-free turnovers and large
              commercial spaces, find the right clean for your space.
            </p>
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-[var(--space-16)] md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              tags={[...service.tags]}
              description={service.description}
              imageSrc={service.imageSrc}
              imageAlt={service.imageAlt}
              href={service.href}
              isExpanded={expandedIndex === index}
              onToggleExpand={() => handleToggleExpand(index)}
              className="md:last:col-span-2 lg:last:col-span-1"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
