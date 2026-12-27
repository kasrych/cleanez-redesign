"use client";

import { useId } from "react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import type { ServiceCategory } from "@/components/booking/CleaningTypeSelector";
import SelectionCard from "@/components/booking/SelectionCard";

export type VisitFrequency = "one-time" | "weekly" | "bi-weekly" | "monthly";
export type FurnishingState = "bare" | "furnished";

export interface VisitFrequencyOption {
  id: VisitFrequency;
  title: string;
  sublabel: string;
  discountRate: number;
  summaryLabel: string;
  discountLabel: string | null;
  badge?: string;
}

export interface FurnishingStateOption {
  id: FurnishingState;
  title: string;
  description: string;
  priceDelta: number;
  includedLabel?: boolean;
  priceAdjustment?: string;
}

export const VISIT_FREQUENCY_OPTIONS: readonly VisitFrequencyOption[] = [
  {
    id: "one-time",
    title: "One-Time",
    sublabel: "Standard",
    discountRate: 0,
    summaryLabel: "One-Time Clean",
    discountLabel: null,
  },
  {
    id: "weekly",
    title: "Weekly",
    sublabel: "Save 15%",
    discountRate: 0.15,
    summaryLabel: "Per visit • Weekly",
    discountLabel: "Weekly Discount (15%)",
  },
  {
    id: "bi-weekly",
    title: "Bi-Weekly",
    sublabel: "Save 10%",
    discountRate: 0.1,
    summaryLabel: "Per visit • Every 2 Weeks",
    discountLabel: "Bi-Weekly Discount (10%)",
    badge: "Popular",
  },
  {
    id: "monthly",
    title: "Monthly",
    sublabel: "Save 5%",
    discountRate: 0.05,
    summaryLabel: "Per visit • Monthly",
    discountLabel: "Monthly Discount (5%)",
  },
];

export const FURNISHING_STATE_OPTIONS: readonly FurnishingStateOption[] = [
  {
    id: "bare",
    title: "Bare or Empty",
    description:
      "Cleared-out space with only built-in kitchen cabinets, wardrobes, and bath fixtures.",
    priceDelta: 0,
    includedLabel: true,
  },
  {
    id: "furnished",
    title: "Furnished or With Appliances",
    description:
      "Includes surface dusting, dry vacuuming, and exterior wiping of furniture and units.",
    priceDelta: 500,
    priceAdjustment: "+₱ 500",
  },
];

export interface FrequencyOrFurnishingSectionProps {
  category: ServiceCategory;
  visitFrequency: VisitFrequency;
  furnishingState: FurnishingState;
  onVisitFrequencyChange: (frequency: VisitFrequency) => void;
  onFurnishingStateChange: (state: FurnishingState) => void;
  className?: string;
}

export default function FrequencyOrFurnishingSection({
  category,
  visitFrequency,
  furnishingState,
  onVisitFrequencyChange,
  onFurnishingStateChange,
  className = "",
}: FrequencyOrFurnishingSectionProps) {
  const headingId = useId();
  const isTurnover = category === "move-in-out";

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-12)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="03"
        title={
          isTurnover
            ? "What is the furnishing state of the unit?"
            : "How often would you like us to visit?"
        }
      />

      {isTurnover ? (
        <div
          role="radiogroup"
          aria-labelledby={headingId}
          className="grid w-full grid-cols-1 gap-[var(--space-8)] md:grid-cols-2 md:gap-[var(--space-12)]"
        >
          {FURNISHING_STATE_OPTIONS.map((option) => (
            <SelectionCard
              key={option.id}
              title={option.title}
              description={option.description}
              includedLabel={option.includedLabel}
              priceAdjustment={option.priceAdjustment}
              selected={furnishingState === option.id}
              onSelect={() => onFurnishingStateChange(option.id)}
            />
          ))}
        </div>
      ) : (
        <div
          role="radiogroup"
          aria-labelledby={headingId}
          className="grid w-full grid-cols-1 gap-[var(--space-8)] md:grid-cols-4 md:gap-[var(--space-12)] md:pt-[var(--space-4)] lg:grid-cols-1 lg:gap-[var(--space-8)] lg:pt-0 xl:grid-cols-4 xl:gap-[var(--space-12)] xl:pt-[var(--space-4)]"
        >
          {VISIT_FREQUENCY_OPTIONS.map((option) => (
            <SelectionCard
              key={option.id}
              title={option.title}
              description={option.sublabel}
              badge={option.badge}
              hideRadio
              align="center"
              mobileRow
              selected={visitFrequency === option.id}
              onSelect={() => onVisitFrequencyChange(option.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
