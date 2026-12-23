"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import Image from "next/image";
import { ArrowsLeftRight } from "@phosphor-icons/react";
import TabPill from "@/components/ui/TabPill";

type ComparisonItem = {
  id: string;
  label: string;
  title: string;
  meta: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
};

const COMPARISONS: readonly ComparisonItem[] = [
  {
    id: "residential",
    label: "Residential Cleaning",
    title: "Routine Condo Upkeep (Living Area)",
    meta: "1-Bedroom Condo (45 sqm) • Completed by 2 cleaners in 2.5 hours",
    beforeImage: "/images/before-after/residential-before.webp",
    afterImage: "/images/before-after/residential-after.webp",
    beforeAlt: "Cluttered residential condo living area before CleanEZ service",
    afterAlt: "Spotless residential condo living area after CleanEZ service",
  },
  {
    id: "move-in-out",
    label: "Move-In / Move-Out",
    title: "Unpacking & Turnover Reset (Living Area)",
    meta: "2-Bedroom Condo (75 sqm) • Completed by 3 cleaners in 4.5 hours",
    beforeImage: "/images/before-after/turnover-before.webp",
    afterImage: "/images/before-after/turnover-after.webp",
    beforeAlt: "Move-in turnover condo unit before deep cleaning",
    afterAlt: "Reset and move-in ready condo unit after CleanEZ turnover clean",
  },
  {
    id: "commercial",
    label: "Commercial Cleaning",
    title: "After-Hours Workspace Clean (Main Office)",
    meta: "Open-Plan Office (180 sqm) • Completed by 4 cleaners in 4 hours",
    beforeImage: "/images/before-after/commercial-before.webp",
    afterImage: "/images/before-after/commercial-after.webp",
    beforeAlt: "Open-plan commercial office workspace before after-hours clean",
    afterAlt: "Fresh and organized open-plan office after CleanEZ commercial clean",
  },
];

const MIN_POSITION = 2;
const MAX_POSITION = 98;

function clampPosition(value: number): number {
  return Math.min(Math.max(value, MIN_POSITION), MAX_POSITION);
}

export default function BeforeAfter() {
  const [activeId, setActiveId] = useState<string>(COMPARISONS[0].id);
  const [position, setPosition] = useState<number>(50);

  const sliderFrameRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const activeItem =
    COMPARISONS.find((item) => item.id === activeId) ?? COMPARISONS[0];

  const updatePositionFromClientX = (clientX: number) => {
    const frame = sliderFrameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPosition(nextPercent));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerEnd = () => {
    isDraggingRef.current = false;
  };

  const handleSliderKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 5;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((prev) => clampPosition(prev - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((prev) => clampPosition(prev + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(MIN_POSITION);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(MAX_POSITION);
    }
  };

  const handleTabSelect = (id: string) => {
    setActiveId(id);
    setPosition(50);
  };

  return (
    <section
      id="before-and-after"
      aria-labelledby="before-after-heading"
      className="scroll-mt-24 w-full bg-surface-primary"
    >
      <div className="mx-auto flex w-full max-w-[1679px] flex-col items-start gap-[var(--space-24)] px-[var(--padding-horizontal)] py-[var(--padding-vertical)] md:items-center md:gap-[var(--space-32)]">
        {/* Section Header */}
        <div className="flex w-full max-w-[677px] flex-col items-start gap-[var(--space-8)] text-left md:items-center md:text-center">
          <h2
            id="before-after-heading"
            className="type-h1 w-full text-text-primary"
          >
            A difference you can{" "}
            <span className="whitespace-nowrap text-text-accent-on-primary">
              see and feel
            </span>
          </h2>
          <p className="type-body-regular w-full text-balance text-text-body-primary">
            See how our teams tackle everyday clutter, stubborn kitchen buildup,
            and post-renovation dust.
          </p>
        </div>

        {/* Service Category Tabs */}
        <div
          role="tablist"
          aria-label="Before and after service categories"
          className="flex w-full flex-wrap items-center justify-start gap-[var(--space-8)] md:justify-center md:gap-[var(--space-12)]"
        >
          {COMPARISONS.map((item) => (
            <TabPill
              key={item.id}
              label={item.label}
              isActive={item.id === activeItem.id}
              onClick={() => handleTabSelect(item.id)}
              role="tab"
              ariaControls="before-after-panel"
            />
          ))}
        </div>

        {/* Active Comparison Panel */}
        <div
          id="before-after-panel"
          role="tabpanel"
          aria-label={activeItem.label}
          className="flex w-full flex-col items-start gap-[var(--space-16)] md:items-center md:gap-[var(--space-20)]"
        >
          {/* Desktop & Tablet (md+): Draggable Before/After Comparison Slider */}
          <div
            ref={sliderFrameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className="relative hidden aspect-[16/10] w-full max-w-[1120px] cursor-ew-resize overflow-hidden rounded-8 bg-surface-brand shadow-sm select-none touch-none md:block lg:h-[580px] lg:aspect-auto"
          >
            {/* Base Layer: After Photo */}
            <Image
              src={activeItem.afterImage}
              alt={activeItem.afterAlt}
              fill
              sizes="(max-width: 1120px) 100vw, 1120px"
              className="pointer-events-none object-cover"
            />

            {/* Top Layer: Before Photo (Clipped horizontally, zero squish) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src={activeItem.beforeImage}
                alt={activeItem.beforeAlt}
                fill
                sizes="(max-width: 1120px) 100vw, 1120px"
                className="pointer-events-none object-cover"
              />
            </div>

            {/* Vertical Divider Line */}
            <div
              aria-hidden="true"
              style={{ left: `${position}%` }}
              className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-surface-secondary"
            />

            {/* Circular Drag Handle (Keyboard & Pointer Accessible) */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Compare before and after cleaning photos"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(position)}
              onKeyDown={handleSliderKeyDown}
              style={{ left: `${position}%` }}
              className="absolute top-1/2 z-20 flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-surface-secondary text-text-primary shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
            >
              <ArrowsLeftRight size={20} weight="bold" aria-hidden="true" />
            </div>

            {/* Corner Badges */}
            <span className="type-body-sm pointer-events-none absolute bottom-4 left-4 z-10 rounded-4 bg-button-primary px-[var(--space-12)] py-[var(--space-8)] font-bold text-text-on-primary shadow-xs">
              Before
            </span>
            <span className="type-body-sm pointer-events-none absolute right-4 bottom-4 z-10 rounded-4 bg-button-brand px-[var(--space-12)] py-[var(--space-8)] font-bold text-text-primary shadow-xs">
              After
            </span>
          </div>

          {/* Mobile (< md): Stacked Before & After Photo Cards */}
          <div className="flex w-full flex-col gap-[var(--space-12)] md:hidden">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-8 bg-surface-brand shadow-xs">
              <Image
                src={activeItem.beforeImage}
                alt={activeItem.beforeAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <span className="type-body-sm pointer-events-none absolute top-3 right-3 z-10 rounded-4 bg-button-primary px-[var(--space-12)] py-[var(--space-4)] font-bold text-text-on-primary shadow-xs">
                Before
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-8 bg-surface-brand shadow-xs">
              <Image
                src={activeItem.afterImage}
                alt={activeItem.afterAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <span className="type-body-sm pointer-events-none absolute top-3 right-3 z-10 rounded-4 bg-button-brand px-[var(--space-12)] py-[var(--space-4)] font-bold text-text-primary shadow-xs">
                After
              </span>
            </div>
          </div>

          {/* Caption & Metadata */}
          <div className="flex w-full flex-col gap-[var(--space-4)] text-left md:text-center">
            <h3 className="type-body-regular font-bold text-text-primary">
              {activeItem.title}
            </h3>
            <p className="type-body-sm text-text-body-secondary">
              {activeItem.meta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
