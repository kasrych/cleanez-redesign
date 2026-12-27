"use client";

import { useId } from "react";
import BookingAccordionItem from "@/components/booking/AccordionItem";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import type { ServiceCategory } from "@/components/booking/CleaningTypeSelector";

export interface AddOnOption {
  id: string;
  label: string;
  price: number;
}

export const EXTRA_DETAILING_OPTIONS: Record<
  ServiceCategory,
  readonly AddOnOption[]
> = {
  residential: [
    { id: "inside-fridge", label: "Inside Fridge Cleaning", price: 350 },
    {
      id: "inside-oven-hood",
      label: "Inside Oven & Hood Degreasing",
      price: 400,
    },
    {
      id: "inside-cabinets-drawers",
      label: "Inside Cabinets & Drawers",
      price: 450,
    },
    {
      id: "kitchen-grease-trap",
      label: "Kitchen Grease Trap Cleaning",
      price: 500,
    },
    {
      id: "upholstery-steam",
      label: "Upholstery Steam Extraction",
      price: 500,
    },
    {
      id: "interior-window-glass",
      label: "Interior Window Glass Cleaning",
      price: 350,
    },
  ],
  "move-in-out": [
    { id: "inside-fridge", label: "Inside Fridge Cleaning", price: 350 },
    {
      id: "inside-oven-hood",
      label: "Inside Oven & Hood Degreasing",
      price: 400,
    },
    {
      id: "kitchen-grease-trap",
      label: "Kitchen Grease Trap Cleaning",
      price: 500,
    },
    {
      id: "upholstery-steam",
      label: "Upholstery Steam Extraction",
      price: 500,
    },
    {
      id: "wall-spot-adhesive",
      label: "Wall Spot & Adhesive Removal",
      price: 450,
    },
    {
      id: "interior-window-screen",
      label: "Interior Window & Screen Cleaning",
      price: 450,
    },
  ],
  commercial: [
    {
      id: "inside-pantry-appliances",
      label: "Inside Pantry Appliances",
      price: 400,
    },
    {
      id: "high-glass-partition",
      label: "High Glass Partition Polish",
      price: 500,
    },
    {
      id: "chairs-lounge-steam",
      label: "Chairs & Lounge Steam Extraction",
      price: 600,
    },
    {
      id: "carpet-spot-shampooing",
      label: "Carpet Spot Shampooing",
      price: 800,
    },
    {
      id: "high-bay-lighting-signage",
      label: "High-Bay Lighting & Signage Dusting",
      price: 450,
    },
    {
      id: "desk-peripheral-sanitization",
      label: "Desk Peripheral Sanitization",
      price: 450,
    },
  ],
};

export function calculateAddOnsTotal(
  category: ServiceCategory,
  selectedIds: readonly string[]
): number {
  const options = EXTRA_DETAILING_OPTIONS[category];
  return options.reduce(
    (sum, option) => (selectedIds.includes(option.id) ? sum + option.price : sum),
    0
  );
}

export interface ExtraDetailingSectionProps {
  category: ServiceCategory;
  selectedIds: readonly string[];
  onToggle: (id: string) => void;
  className?: string;
}

export default function ExtraDetailingSection({
  category,
  selectedIds,
  onToggle,
  className = "",
}: ExtraDetailingSectionProps) {
  const headingId = useId();
  const options = EXTRA_DETAILING_OPTIONS[category];

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-12)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="04"
        title="Optional Extra Detailing"
      />

      <div
        role="group"
        aria-labelledby={headingId}
        className="grid w-full grid-cols-1 gap-[var(--space-8)] md:grid-cols-2 md:gap-[var(--space-12)] lg:grid-cols-1 lg:gap-[var(--space-8)] xl:grid-cols-2 xl:gap-[var(--space-12)]"
      >
        {options.map((option) => (
          <BookingAccordionItem
            key={option.id}
            variant="addon"
            label={option.label}
            price={`₱ ${option.price.toLocaleString("en-PH")}`}
            selected={selectedIds.includes(option.id)}
            onToggle={() => onToggle(option.id)}
          />
        ))}
      </div>
    </section>
  );
}
