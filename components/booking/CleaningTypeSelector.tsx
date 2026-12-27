"use client";

import { useId, useState } from "react";
import { Info } from "@phosphor-icons/react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import SelectionCard from "@/components/booking/SelectionCard";
import Tabs, { type TabOption } from "@/components/ui/Tabs";

export type ServiceCategory = "residential" | "move-in-out" | "commercial";
export type CleaningTier = "standard" | "upgrade";

export interface CleaningTierConfig {
  id: CleaningTier;
  title: string;
  description: string;
  priceDelta: number;
  priceAdjustment?: string;
  includedLabel?: boolean;
}

export interface CleaningCategoryConfig {
  category: ServiceCategory;
  tabLabel: string;
  tiers: readonly [CleaningTierConfig, CleaningTierConfig];
  checklistPrefix: string;
  checklistLabel: string;
}

export const CLEANING_TYPE_CONFIG: Record<
  ServiceCategory,
  CleaningCategoryConfig
> = {
  residential: {
    category: "residential",
    tabLabel: "Residential",
    tiers: [
      {
        id: "standard",
        title: "Standard Upkeep",
        description:
          "Routine surface dusting, floor vacuuming & mopping, kitchen & appliance exterior wipe-down, bed making, and standard bathroom sanitization.",
        priceDelta: 0,
        includedLabel: true,
      },
      {
        id: "upgrade",
        title: "Full Deep Clean",
        description:
          "Includes all Standard Upkeep tasks + scrubbed tile grout & bathroom scale, baseboards, window tracks, ceiling fans, AC vents, and under furniture.",
        priceDelta: 800,
        priceAdjustment: "+₱ 800",
      },
    ],
    checklistPrefix: "Every visit follows our",
    checklistLabel: "CleanEZ Residential Cleaning Checklist",
  },
  "move-in-out": {
    category: "move-in-out",
    tabLabel: "Move-In / Out",
    tiers: [
      {
        id: "standard",
        title: "Standard Turnover Clean",
        description:
          "Full sanitization for newly vacated or handover-ready spaces. Includes inside built-in cabinets, drawers, wardrobes, baseboards, and floor.",
        priceDelta: 0,
        includedLabel: true,
      },
      {
        id: "upgrade",
        title: "Post-Renovation Turnover",
        description:
          "Heavy-duty removal of fine construction dust, paint splatters, grout haze, and contractor debris using industrial HEPA vacuums.",
        priceDelta: 1200,
        priceAdjustment: "+₱ 1,200",
      },
    ],
    checklistPrefix: "Every turnover clean follows our",
    checklistLabel: "CleanEZ Move-In / Move-Out Checklist",
  },
  commercial: {
    category: "commercial",
    tabLabel: "Commercial",
    tiers: [
      {
        id: "standard",
        title: "Workspace Upkeep",
        description:
          "Covers workstations, reception areas, common walkways, high-touch surface disinfection, trash removal, and standard restroom sanitization.",
        priceDelta: 0,
        includedLabel: true,
      },
      {
        id: "upgrade",
        title: "Commercial Deep Sanitization",
        description:
          "Intensive reset including rotary floor scrubbing, tile grout detailing, high ceiling & air vent dusting, baseboard wiping, and washroom descaling.",
        priceDelta: 1500,
        priceAdjustment: "+₱ 1,500",
      },
    ],
    checklistPrefix: "Every visit follows our",
    checklistLabel: "CleanEZ Commercial Facility Checklist",
  },
};

export const SERVICE_CATEGORY_TABS: readonly TabOption<ServiceCategory>[] = [
  { value: "residential", label: CLEANING_TYPE_CONFIG.residential.tabLabel },
  {
    value: "move-in-out",
    label: CLEANING_TYPE_CONFIG["move-in-out"].tabLabel,
  },
  { value: "commercial", label: CLEANING_TYPE_CONFIG.commercial.tabLabel },
];

export interface CleaningTypeSelectorProps {
  category?: ServiceCategory | null;
  selectedTier?: CleaningTier | null;
  onCategoryChange?: (category: ServiceCategory) => void;
  onTierChange?: (tier: CleaningTier) => void;
  onOpenChecklist?: (category: ServiceCategory) => void;
  className?: string;
}

export default function CleaningTypeSelector({
  category: controlledCategory,
  selectedTier: controlledTier,
  onCategoryChange,
  onTierChange,
  onOpenChecklist,
  className = "",
}: CleaningTypeSelectorProps) {
  const [internalCategory, setInternalCategory] =
    useState<ServiceCategory | null>(null);
  const [internalTier, setInternalTier] = useState<CleaningTier | null>(null);
  const headingId = useId();

  const category =
    controlledCategory !== undefined ? controlledCategory : internalCategory;
  const selectedTier =
    controlledTier !== undefined ? controlledTier : internalTier;
  const config = category ? CLEANING_TYPE_CONFIG[category] : null;

  const handleCategoryChange = (nextCategory: ServiceCategory) => {
    if (controlledCategory === undefined) {
      setInternalCategory(nextCategory);
      setInternalTier(null);
    }
    onCategoryChange?.(nextCategory);
  };

  const handleTierChange = (nextTier: CleaningTier) => {
    if (controlledTier === undefined) {
      setInternalTier(nextTier);
    }
    onTierChange?.(nextTier);
  };

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-12)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="01"
        title="What type of cleaning do you need?"
      />

      <Tabs
        options={SERVICE_CATEGORY_TABS}
        value={category}
        onChange={handleCategoryChange}
        ariaLabel="Cleaning service category"
      />

      {config && category ? (
        <div className="animate-booking-reveal flex w-full flex-col gap-[var(--space-12)]">
          {/* 2-Card Tier Selection Grid */}
          <div
            role="radiogroup"
            aria-labelledby={headingId}
            className="grid w-full grid-cols-1 gap-[var(--space-12)] md:grid-cols-2"
          >
            {config.tiers.map((tier) => (
              <SelectionCard
                key={`${category}-${tier.id}`}
                title={tier.title}
                description={tier.description}
                includedLabel={tier.includedLabel}
                priceAdjustment={tier.priceAdjustment}
                selected={selectedTier === tier.id}
                onSelect={() => handleTierChange(tier.id)}
              />
            ))}
          </div>

          {/* Bottom Checklist Info Row */}
          <div className="flex w-full items-start gap-[var(--space-8)]">
            <Info
              size={18}
              weight="regular"
              aria-hidden="true"
              className="mt-[2px] shrink-0 text-icon-primary-body"
            />
            <p className="type-body-sm min-w-0 flex-1 text-text-body-secondary">
              <strong className="font-bold text-text-primary">
                What&apos;s included?
              </strong>{" "}
              {config.checklistPrefix}{" "}
              <a
                href="#checklist"
                onClick={(event) => {
                  event.preventDefault();
                  onOpenChecklist?.(category);
                }}
                className="inline cursor-pointer rounded-2 font-bold text-text-primary underline decoration-border-brand-navy underline-offset-2 transition-colors duration-200 hover:text-text-accent hover:decoration-border-brand-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
              >
                {config.checklistLabel}
              </a>
              .
            </p>
          </div>
        </div>
      ) : (
        <p className="type-body-sm text-text-body-secondary">
          Choose a cleaning type to view available packages.
        </p>
      )}
    </section>
  );
}
