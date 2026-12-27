"use client";

import { useId } from "react";
import {
  Bed,
  Door,
  HouseLine,
  Info,
  PawPrint,
  Shower,
  Toilet,
} from "@phosphor-icons/react";
import BookingAccordion, {
  getExtraRoomsForCategory,
} from "@/components/booking/Accordion";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import type {
  CleaningTier,
  ServiceCategory,
} from "@/components/booking/CleaningTypeSelector";
import EstimatedFloorArea from "@/components/booking/EstimatedFloorArea";
import QuantityCard from "@/components/booking/QuantityCard";
import Tabs, { type TabOption } from "@/components/ui/Tabs";

export type PropertyType = "condo" | "house" | "office" | "retail";

export interface SpaceDetailsState {
  propertyType: PropertyType | null;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  pets: number;
  selectedExtraRoomIds: string[];
  floorArea: number;
}

interface FloorAreaConfig {
  min: number;
  max: number;
  defaultValue: number;
  ticks: readonly [string, string, string, string, string];
}

interface SpaceDetailsCategoryConfig {
  tabs: readonly TabOption<PropertyType>[];
  includedCopy: string;
  floorArea: FloorAreaConfig;
}

export const SPACE_DETAILS_CONFIG: Record<
  ServiceCategory,
  SpaceDetailsCategoryConfig
> = {
  residential: {
    tabs: [
      { value: "condo", label: "Condo / Apartment" },
      { value: "house", label: "Residential House" },
    ],
    includedCopy:
      "Kitchen, Living Area, and Dining Area are already included in your base quote — add extra spaces below.",
    floorArea: {
      min: 20,
      max: 250,
      defaultValue: 45,
      ticks: ["20 sqm", "75 sqm", "130 sqm", "190 sqm", "250+ sqm"],
    },
  },
  "move-in-out": {
    tabs: [
      { value: "condo", label: "Condo / Apartment" },
      { value: "house", label: "Residential House" },
    ],
    includedCopy:
      "Kitchen, Living Area, and Dining Area are already included in your base quote — add extra spaces below.",
    floorArea: {
      min: 20,
      max: 250,
      defaultValue: 45,
      ticks: ["20 sqm", "75 sqm", "130 sqm", "190 sqm", "250+ sqm"],
    },
  },
  commercial: {
    tabs: [
      { value: "office", label: "Office / Studio" },
      { value: "retail", label: "Retail / Commercial Space" },
    ],
    includedCopy:
      "Main work floor, customer area, reception, and standard hallways are included in your base quote — add specialized zones below.",
    floorArea: {
      min: 30,
      max: 500,
      defaultValue: 50,
      ticks: ["30 sqm", "150 sqm", "270 sqm", "385 sqm", "500+ sqm"],
    },
  },
};

export function createInitialSpaceDetails(
  category: ServiceCategory
): SpaceDetailsState {
  const config = SPACE_DETAILS_CONFIG[category];
  return {
    propertyType: null,
    bedrooms: 0,
    bathrooms: 1,
    floors: 1,
    pets: 0,
    selectedExtraRoomIds: [],
    floorArea: config.floorArea.defaultValue,
  };
}

interface FloorBand {
  maxSqm: number;
  baseTotal: number;
  cleaners: number;
  durationHours: number;
}

const RESIDENTIAL_BANDS: readonly FloorBand[] = [
  { maxSqm: 40, baseTotal: 1500, cleaners: 2, durationHours: 2 },
  { maxSqm: 65, baseTotal: 1850, cleaners: 2, durationHours: 2.5 },
  { maxSqm: 95, baseTotal: 2200, cleaners: 2, durationHours: 3 },
  { maxSqm: 130, baseTotal: 2600, cleaners: 2, durationHours: 3.5 },
  { maxSqm: 180, baseTotal: 3100, cleaners: 3, durationHours: 4 },
  { maxSqm: 249, baseTotal: 3700, cleaners: 4, durationHours: 4.5 },
];

const TURNOVER_BANDS: readonly FloorBand[] = [
  { maxSqm: 40, baseTotal: 2800, cleaners: 2, durationHours: 3 },
  { maxSqm: 65, baseTotal: 3250, cleaners: 3, durationHours: 3.5 },
  { maxSqm: 95, baseTotal: 3700, cleaners: 3, durationHours: 4 },
  { maxSqm: 130, baseTotal: 4200, cleaners: 4, durationHours: 4 },
  { maxSqm: 180, baseTotal: 4800, cleaners: 4, durationHours: 4.5 },
  { maxSqm: 249, baseTotal: 5500, cleaners: 5, durationHours: 4.5 },
];

const COMMERCIAL_BANDS: readonly FloorBand[] = [
  { maxSqm: 50, baseTotal: 2200, cleaners: 2, durationHours: 2.5 },
  { maxSqm: 100, baseTotal: 2700, cleaners: 2, durationHours: 3 },
  { maxSqm: 175, baseTotal: 3300, cleaners: 3, durationHours: 3.5 },
  { maxSqm: 250, baseTotal: 4000, cleaners: 3, durationHours: 4 },
  { maxSqm: 375, baseTotal: 4800, cleaners: 4, durationHours: 4.5 },
  { maxSqm: 499, baseTotal: 5700, cleaners: 5, durationHours: 4.5 },
];

export interface StepTwoPricingResult {
  baseRate: number;
  extraRoomsTotal: number;
  isCustomQuote: boolean;
  recommendedAssignment: string;
}

export function calculateStepTwoPricing(
  category: ServiceCategory,
  selectedTier: CleaningTier,
  space: SpaceDetailsState
): StepTwoPricingResult {
  const config = SPACE_DETAILS_CONFIG[category];
  const isCustomQuote = space.floorArea >= config.floorArea.max;

  const bands =
    category === "commercial"
      ? COMMERCIAL_BANDS
      : category === "move-in-out"
        ? TURNOVER_BANDS
        : RESIDENTIAL_BANDS;

  const band =
    bands.find((entry) => space.floorArea <= entry.maxSqm) ??
    bands[bands.length - 1];

  // Extra bedrooms/offices (2+) & bathrooms/restrooms (2+)
  const extraBedrooms = Math.max(0, space.bedrooms - 1);
  const extraBathrooms = Math.max(0, space.bathrooms - 1);
  const bedroomFee = extraBedrooms * (category === "commercial" ? 250 : 200);
  const bathroomFee = extraBathrooms * 350;

  // Accordion selected extra rooms / facility zones
  const extraGroup = getExtraRoomsForCategory(category);
  const selectedZonesTotal = extraGroup.items.reduce(
    (sum, item) =>
      space.selectedExtraRoomIds.includes(item.id) ? sum + item.price : sum,
    0
  );

  const extraRoomsTotal = bedroomFee + bathroomFee + selectedZonesTotal;

  // Crew & duration dispatch estimate (per docs/pricing-spec.md)
  let cleaners = band.cleaners;
  let hours = band.durationHours;

  if (selectedTier === "upgrade") {
    if (category === "residential") {
      hours += 1;
    } else {
      cleaners = Math.max(3, cleaners + 1);
    }
  }

  if (space.bathrooms >= 3) {
    cleaners += 1;
  }

  if (space.floors >= 2 && space.floorArea > 100) {
    cleaners = Math.max(3, cleaners);
  }

  if (space.selectedExtraRoomIds.length >= 3) {
    cleaners += 1;
  } else if (space.selectedExtraRoomIds.length >= 1) {
    hours += 0.5;
  }

  const ceiling = category === "residential" ? 3.5 : 4.0;
  if (hours > ceiling) {
    cleaners += 1;
    hours = Math.min(4.5, Math.max(2.5, hours - 0.5));
  }

  const formattedHours = Number.isInteger(hours)
    ? String(hours)
    : hours.toFixed(1);
  const recommendedAssignment = `${cleaners} cleaners for ~${formattedHours} hours (all equipment included)`;

  return {
    baseRate: band.baseTotal,
    extraRoomsTotal,
    isCustomQuote,
    recommendedAssignment,
  };
}

export interface SpaceDetailsSectionProps {
  category: ServiceCategory;
  value: SpaceDetailsState;
  onChange: (nextState: SpaceDetailsState) => void;
  recommendedAssignment: string;
  className?: string;
}

export default function SpaceDetailsSection({
  category,
  value,
  onChange,
  recommendedAssignment,
  className = "",
}: SpaceDetailsSectionProps) {
  const headingId = useId();
  const config = SPACE_DETAILS_CONFIG[category];
  const isResidential = category === "residential";
  const isCommercial = category === "commercial";

  const updateField = <K extends keyof SpaceDetailsState>(
    field: K,
    fieldValue: SpaceDetailsState[K]
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  const handleToggleExtraRoom = (id: string) => {
    const exists = value.selectedExtraRoomIds.includes(id);
    const nextIds = exists
      ? value.selectedExtraRoomIds.filter((item) => item !== id)
      : [...value.selectedExtraRoomIds, id];
    updateField("selectedExtraRoomIds", nextIds);
  };

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-12)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="02"
        title="Tell us about your space"
      />

      {/* Property Type Tabs */}
      <Tabs
        options={config.tabs}
        value={value.propertyType}
        onChange={(nextType) => updateField("propertyType", nextType)}
        ariaLabel="Property type"
      />

      {value.propertyType !== null ? (
        <div className="animate-booking-reveal flex w-full flex-col gap-[var(--space-12)]">
          {/* Quantity Cards Grid */}
          <div
            className={`grid w-full gap-[var(--space-8)] md:gap-[var(--space-12)] ${
              isResidential
                ? "grid-cols-1 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
                : "grid-cols-1 md:grid-cols-3"
            }`}
          >
            <QuantityCard
              icon={
                isCommercial ? (
                  <Door weight="regular" />
                ) : (
                  <Bed weight="regular" />
                )
              }
              label={isCommercial ? "Private Offices" : "Bedrooms"}
              value={value.bedrooms}
              min={0}
              max={15}
              onChange={(next) => updateField("bedrooms", next)}
            />

            <QuantityCard
              icon={
                isCommercial ? (
                  <Toilet weight="regular" />
                ) : (
                  <Shower weight="regular" />
                )
              }
              label={isCommercial ? "Restrooms" : "Bathrooms"}
              value={value.bathrooms}
              min={1}
              max={15}
              onChange={(next) => updateField("bathrooms", next)}
            />

            <QuantityCard
              icon={<HouseLine weight="regular" />}
              label="Floors"
              value={value.floors}
              min={1}
              max={10}
              onChange={(next) => updateField("floors", next)}
            />

            {isResidential && (
              <QuantityCard
                icon={<PawPrint weight="regular" />}
                label="Pets"
                value={value.pets}
                min={0}
                max={10}
                onChange={(next) => updateField("pets", next)}
              />
            )}
          </div>

          {/* Included-Spaces Helper Note */}
          <div className="flex w-full items-start gap-[var(--space-8)]">
            <Info
              size={18}
              weight="regular"
              aria-hidden="true"
              className="mt-[2px] shrink-0 text-icon-primary-body"
            />
            <p className="type-body-sm min-w-0 flex-1 text-text-body-secondary">
              {config.includedCopy}
            </p>
          </div>

          {/* Additional Rooms / Specialized Facility Zones Accordion */}
          <BookingAccordion
            category={category}
            selectedIds={value.selectedExtraRoomIds}
            onToggleItem={handleToggleExtraRoom}
          />

          {/* Estimated Floor Area Slider + Input */}
          <EstimatedFloorArea
            value={value.floorArea}
            onChange={(nextArea) => updateField("floorArea", nextArea)}
            min={config.floorArea.min}
            max={config.floorArea.max}
            ticks={config.floorArea.ticks}
            recommendedAssignment={recommendedAssignment}
            className="mt-[var(--space-4)]"
          />
        </div>
      ) : (
        <p className="type-body-sm text-text-body-secondary">
          Select your property type to configure space details.
        </p>
      )}
    </section>
  );
}
