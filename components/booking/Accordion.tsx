"use client";

import { useId, useState, type ComponentType } from "react";
import {
  Armchair,
  Bed,
  Car,
  CaretDown,
  CoatHanger,
  Coffee,
  CookingPot,
  DoorOpen,
  HardDrives,
  Laptop,
  LetterCircleP,
  Minus,
  Package,
  Plus,
  PresentationChart,
  Sun,
  Television,
  WashingMachine,
  Wind,
  type IconProps,
} from "@phosphor-icons/react";
import BookingAccordionItem from "@/components/booking/AccordionItem";
import type { ServiceCategory } from "@/components/booking/CleaningTypeSelector";
import { getIconButtonClasses } from "@/components/ui/IconButton";

export interface ExtraRoomItem {
  id: string;
  label: string;
  price: number;
  priceLabel: string;
  Icon: ComponentType<IconProps>;
}

export interface ExtraRoomsGroup {
  triggerLabel: string;
  items: readonly ExtraRoomItem[];
}

export const RESIDENTIAL_EXTRA_ROOMS: ExtraRoomsGroup = {
  triggerLabel: "Add additional rooms here.",
  items: [
    {
      id: "balcony",
      label: "Balcony",
      price: 250,
      priceLabel: "+₱ 250",
      Icon: Sun,
    },
    {
      id: "home-office",
      label: "Home Office",
      price: 300,
      priceLabel: "+₱ 300",
      Icon: Laptop,
    },
    {
      id: "laundry-service-area",
      label: "Laundry or Service Area",
      price: 250,
      priceLabel: "+₱ 250",
      Icon: WashingMachine,
    },
    {
      id: "auxiliary-kitchen",
      label: "Auxiliary or Dirty Kitchen",
      price: 350,
      priceLabel: "+₱ 350",
      Icon: CookingPot,
    },
    {
      id: "helpers-quarters",
      label: "Helper's Quarters",
      price: 300,
      priceLabel: "+₱ 300",
      Icon: Bed,
    },
    {
      id: "storage-closet",
      label: "Storage or Walk-In Closet",
      price: 200,
      priceLabel: "+₱ 200",
      Icon: CoatHanger,
    },
    {
      id: "family-media-room",
      label: "Family or Media Room",
      price: 350,
      priceLabel: "+₱ 350",
      Icon: Television,
    },
    {
      id: "carport-garage",
      label: "Carport or Garage Sweep",
      price: 300,
      priceLabel: "+₱ 300",
      Icon: Car,
    },
  ],
};

export const COMMERCIAL_FACILITY_ZONES: ExtraRoomsGroup = {
  triggerLabel: "Add specialized facility zones here.",
  items: [
    {
      id: "office-pantry",
      label: "Office Pantry",
      price: 350,
      priceLabel: "+₱ 350",
      Icon: Coffee,
    },
    {
      id: "conference-boardroom",
      label: "Conference or Boardroom",
      price: 350,
      priceLabel: "+₱ 350",
      Icon: PresentationChart,
    },
    {
      id: "inventory-area",
      label: "Inventory Area",
      price: 400,
      priceLabel: "+₱ 400",
      Icon: Package,
    },
    {
      id: "waiting-lounge-lobby",
      label: "Waiting Lounge or Lobby",
      price: 300,
      priceLabel: "+₱ 300",
      Icon: Armchair,
    },
    {
      id: "outdoor-terrace",
      label: "Outdoor Terrace or Deck",
      price: 300,
      priceLabel: "+₱ 300",
      Icon: Wind,
    },
    {
      id: "staff-locker-shower",
      label: "Staff Locker or Shower Area",
      price: 400,
      priceLabel: "+₱ 400",
      Icon: DoorOpen,
    },
    {
      id: "equipment-room",
      label: "Equipment Room",
      price: 250,
      priceLabel: "+₱ 250",
      Icon: HardDrives,
    },
    {
      id: "parking-slot",
      label: "Parking Slot",
      price: 350,
      priceLabel: "+₱ 350",
      Icon: LetterCircleP,
    },
  ],
};

export function getExtraRoomsForCategory(
  category: ServiceCategory
): ExtraRoomsGroup {
  return category === "commercial"
    ? COMMERCIAL_FACILITY_ZONES
    : RESIDENTIAL_EXTRA_ROOMS;
}

export interface BookingAccordionProps {
  category: ServiceCategory;
  selectedIds: readonly string[];
  onToggleItem: (id: string) => void;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
  className?: string;
}

export default function BookingAccordion({
  category,
  selectedIds,
  onToggleItem,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className = "",
}: BookingAccordionProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const panelId = useId();
  const triggerId = useId();

  const isOpen = controlledOpen ?? internalOpen;
  const group = getExtraRoomsForCategory(category);

  const handleToggleOpen = () => {
    const nextOpen = !isOpen;
    if (controlledOpen === undefined) {
      setInternalOpen(nextOpen);
    }
    onOpenChange?.(nextOpen);
  };

  const indicatorClasses = isOpen
    ? getIconButtonClasses({
        variant: "primary",
        size: "md",
        className: "pointer-events-none",
      })
    : getIconButtonClasses({
        variant: "brand",
        size: "md",
        className:
          "pointer-events-none lg:group-hover:bg-button-brand-hover lg:group-hover:text-icon-on-primary",
      });

  return (
    <div className={`flex w-full flex-col ${className}`}>
      {/* Trigger Bar */}
      <button
        id={triggerId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleToggleOpen}
        className={`group flex w-full cursor-pointer items-center justify-between gap-[var(--space-12)] rounded-4 border px-[var(--space-16)] py-[var(--space-12)] text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy md:px-[var(--space-20)] md:py-[var(--space-16)] ${
          isOpen
            ? "border-border-brand-mint bg-button-brand-hover/70"
            : "border-border-primary bg-surface-secondary lg:hover:border-border-brand-mint lg:hover:bg-surface-primary-mint"
        }`}
      >
        {/* Left: Visual IconButton Indicator + Header Label */}
        <span className="flex min-w-0 flex-1 items-center gap-[var(--space-12)]">
          <span aria-hidden="true" className={indicatorClasses}>
            {isOpen ? (
              <Minus weight="regular" />
            ) : (
              <Plus weight="regular" />
            )}
          </span>
          <span className="type-body-regular min-w-0 flex-1 font-medium text-text-primary">
            {group.triggerLabel}
          </span>
        </span>

        {/* Right: Optional Helper Text (collapsed & md+ only) + Rotating Chevron */}
        <span className="flex shrink-0 items-center gap-[var(--space-12)]">
          {!isOpen && (
            <span className="type-body-sm hidden whitespace-nowrap text-text-body-secondary md:inline">
              Optional
            </span>
          )}
          <CaretDown
            size={18}
            weight="regular"
            aria-hidden="true"
            className={`shrink-0 text-icon-primary transition-transform duration-200 motion-reduce:transition-none ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {/* Expandable Items Grid */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="@container overflow-hidden">
          <div className="grid grid-cols-1 gap-[var(--space-8)] px-[2px] pt-[var(--space-12)] pb-[2px] @[640px]:grid-cols-2 md:gap-[var(--space-12)]">
            {group.items.map(({ id, label, priceLabel, Icon }) => (
              <BookingAccordionItem
                key={id}
                icon={<Icon weight="regular" />}
                label={label}
                price={priceLabel}
                selected={selectedIds.includes(id)}
                onToggle={() => onToggleItem(id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
