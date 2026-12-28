"use client";

import { Fragment, useId } from "react";
import { getExtraRoomsForCategory } from "@/components/booking/Accordion";
import type { AddressDetailsState } from "@/components/booking/AddressSection";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import {
  CLEANING_TYPE_CONFIG,
  type CleaningTier,
  type ServiceCategory,
} from "@/components/booking/CleaningTypeSelector";
import type { ContactDetailsState } from "@/components/booking/ContactDetailsSection";
import { EXTRA_DETAILING_OPTIONS } from "@/components/booking/ExtraDetailingSection";
import {
  FURNISHING_STATE_OPTIONS,
  VISIT_FREQUENCY_OPTIONS,
  type FurnishingState,
  type VisitFrequency,
} from "@/components/booking/FrequencyOrFurnishingSection";
import {
  PROPERTY_ACCESS_OPTIONS,
  type PropertyAccessState,
} from "@/components/booking/PropertyAccessSection";
import {
  SPACE_DETAILS_CONFIG,
  type SpaceDetailsState,
} from "@/components/booking/SpaceDetailsSection";
import {
  STANDARD_TIME_SLOTS,
  parseAssignmentEstimate,
} from "@/components/booking/TimeSlotSection";
import { METRO_MANILA_PROVINCE } from "@/lib/phLocations";

const SERVICE_DISPLAY_NAMES: Record<ServiceCategory, string> = {
  residential: "Residential Cleaning",
  "move-in-out": "Move-In / Move-Out",
  commercial: "Commercial Cleaning",
};

const FREQUENCY_DISPLAY_NAMES: Record<VisitFrequency, string> = {
  "one-time": "One-Time",
  weekly: "Weekly",
  "bi-weekly": "Every 2 Weeks",
  monthly: "Monthly",
};

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

function pluralize(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : (plural ?? `${singular}s`)}`;
}

function formatClockTime(totalMinutes: number): string {
  const normalized =
    ((Math.round(totalMinutes) % (24 * 60)) + 24 * 60) % (24 * 60);
  const hours24 = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const paddedMinutes = String(minutes).padStart(2, "0");
  return `${hours12}:${paddedMinutes} ${period}`;
}

function DotSeparator() {
  return (
    <span
      aria-hidden="true"
      className="size-1 shrink-0 rounded-full bg-text-body-secondary/50"
    />
  );
}

export interface ReviewBookingSectionProps {
  category: ServiceCategory;
  selectedTier: CleaningTier;
  spaceDetails: SpaceDetailsState;
  visitFrequency: VisitFrequency;
  furnishingState: FurnishingState;
  selectedAddOns: readonly string[];
  recommendedAssignment: string;
  selectedDate: Date | null;
  selectedTimeSlot: string | null;
  contactDetails: ContactDetailsState;
  addressDetails: AddressDetailsState;
  propertyAccess: PropertyAccessState;
  onEditStep: (step: 1 | 2 | 3) => void;
  className?: string;
}

export default function ReviewBookingSection({
  category,
  selectedTier,
  spaceDetails,
  visitFrequency,
  furnishingState,
  selectedAddOns,
  recommendedAssignment,
  selectedDate,
  selectedTimeSlot,
  contactDetails,
  addressDetails,
  propertyAccess,
  onEditStep,
  className = "",
}: ReviewBookingSectionProps) {
  const headingId = useId();
  const isTurnover = category === "move-in-out";
  const isCommercial = category === "commercial";
  const isResidential = category === "residential";

  const tierConfig =
    CLEANING_TYPE_CONFIG[category].tiers.find(
      (tier) => tier.id === selectedTier
    ) ?? CLEANING_TYPE_CONFIG[category].tiers[0];

  const furnishingOption =
    FURNISHING_STATE_OPTIONS.find((opt) => opt.id === furnishingState) ??
    FURNISHING_STATE_OPTIONS[0];

  const frequencyOption =
    VISIT_FREQUENCY_OPTIONS.find((opt) => opt.id === visitFrequency) ??
    VISIT_FREQUENCY_OPTIONS[0];

  const thirdPrimaryLabel = isTurnover
    ? furnishingOption.title
    : FREQUENCY_DISPLAY_NAMES[frequencyOption.id];

  const spaceConfig = SPACE_DETAILS_CONFIG[category];
  const propertyTabLabel =
    spaceConfig.tabs.find((tab) => tab.value === spaceDetails.propertyType)
      ?.label ?? spaceConfig.tabs[0].label;

  const formattedSqm =
    spaceDetails.floorArea >= spaceConfig.floorArea.max
      ? `${spaceConfig.floorArea.max}+ sqm`
      : `${spaceDetails.floorArea} sqm`;

  const roomIndicators: string[] = [
    pluralize(
      spaceDetails.bedrooms,
      isCommercial ? "Private Office" : "Bedroom"
    ),
    pluralize(
      spaceDetails.bathrooms,
      isCommercial ? "Restroom" : "Bathroom"
    ),
    pluralize(spaceDetails.floors, "Floor"),
  ];
  if (isResidential) {
    roomIndicators.push(pluralize(spaceDetails.pets, "Pet"));
  }

  const { cleaners, durationHours } = parseAssignmentEstimate(
    recommendedAssignment
  );
  const formattedHours = Number.isInteger(durationHours)
    ? String(durationHours)
    : durationHours.toFixed(1);

  const selectedExtraRoomItems = getExtraRoomsForCategory(category).items.filter(
    (room) => spaceDetails.selectedExtraRoomIds.includes(room.id)
  );

  const selectedAddOnItems = EXTRA_DETAILING_OPTIONS[category].filter((addon) =>
    selectedAddOns.includes(addon.id)
  );

  // Date & Estimated Finish
  const formattedDate = selectedDate
    ? SHORT_DATE_FORMATTER.format(selectedDate)
    : "—";

  const matchedSlot = STANDARD_TIME_SLOTS.find(
    (slot) => slot.time === selectedTimeSlot
  );
  const estimatedFinish = matchedSlot
    ? formatClockTime(
        matchedSlot.startMinutes + Math.round(durationHours * 60)
      )
    : null;

  // Address & Access
  const addressParts = [
    addressDetails.unitFloor.trim(),
    addressDetails.street.trim(),
    addressDetails.barangayName.trim(),
    addressDetails.cityName.trim(),
  ].filter(Boolean);

  if (
    addressDetails.provinceCode &&
    addressDetails.provinceCode !== METRO_MANILA_PROVINCE.code &&
    addressDetails.provinceName.trim()
  ) {
    addressParts.push(addressDetails.provinceName.trim());
  }

  const formattedAddress = addressParts.join(", ");
  const accessOption = PROPERTY_ACCESS_OPTIONS.find(
    (opt) => opt.id === propertyAccess.accessMethod
  );
  const trimmedLandmark = addressDetails.landmark.trim();
  const trimmedNotes = propertyAccess.specialInstructions.trim();

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-16)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="01"
        title="Review your booking"
        helperText="Double-check your cleaning details before locking in your crew."
      />

      {/* Block 1: SERVICE & SPACE */}
      <div className="flex w-full flex-col gap-[var(--space-8)]">
        <div className="flex w-full items-center justify-between gap-[var(--space-12)]">
          <h4 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
            SERVICE &amp; SPACE
          </h4>
          <button
            type="button"
            onClick={() => onEditStep(1)}
            className="type-body-sm shrink-0 cursor-pointer rounded-2 font-bold text-text-primary underline underline-offset-2 transition-colors duration-150 hover:text-text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            Edit
          </button>
        </div>

        <div className="flex w-full flex-col gap-[var(--space-4)]">
          {/* Primary Bold Summary Row */}
          <div className="flex w-full flex-wrap items-center gap-x-[var(--space-8)] gap-y-[var(--space-4)]">
            <span className="type-body-sm font-bold text-text-primary">
              {SERVICE_DISPLAY_NAMES[category]}
            </span>
            <DotSeparator />
            <span className="type-body-sm font-bold text-text-primary">
              {tierConfig.title}
            </span>
            <DotSeparator />
            <span className="type-body-sm font-bold text-text-primary">
              {thirdPrimaryLabel}
            </span>
          </div>

          {/* Indented Secondary Space Details */}
          <div className="flex w-full flex-col gap-[var(--space-4)] pl-[var(--space-16)]">
            <div className="flex w-full flex-wrap items-center gap-x-[var(--space-8)] gap-y-[var(--space-2)]">
              <span className="type-body-sm text-text-body-secondary">
                {propertyTabLabel}
              </span>
              <DotSeparator />
              <span className="type-body-sm text-text-body-secondary tabular-nums">
                {formattedSqm}
              </span>
            </div>

            <div className="flex w-full flex-wrap items-center gap-x-[var(--space-8)] gap-y-[var(--space-2)]">
              {roomIndicators.map((label, index) => (
                <Fragment key={label}>
                  {index > 0 && <DotSeparator />}
                  <span className="type-body-sm text-text-body-secondary tabular-nums">
                    {label}
                  </span>
                </Fragment>
              ))}
            </div>

            <div className="flex w-full flex-wrap items-center gap-x-[var(--space-8)] gap-y-[var(--space-2)]">
              <span className="type-body-sm text-text-body-secondary tabular-nums">
                {pluralize(cleaners, "Cleaner")}
              </span>
              <DotSeparator />
              <span className="type-body-sm text-text-body-secondary tabular-nums">
                ~ {formattedHours} hrs
              </span>
            </div>
          </div>

          {/* Conditional Extra Rooms (Hidden Figma Layer) */}
          {selectedExtraRoomItems.length > 0 && (
            <div className="mt-[var(--space-4)] flex w-full flex-col gap-[var(--space-4)]">
              <p className="type-body-sm text-text-body-secondary">
                {isCommercial ? "Specialized Facility Zones:" : "Extra Rooms:"}
              </p>
              <ul className="flex w-full flex-col gap-[var(--space-4)] pl-[var(--space-16)]">
                {selectedExtraRoomItems.map((room) => (
                  <li
                    key={room.id}
                    className="flex w-full items-baseline justify-between gap-[var(--space-12)]"
                  >
                    <span className="type-body-sm text-text-body-secondary">
                      {room.label}
                    </span>
                    <span className="type-body-sm shrink-0 whitespace-nowrap text-text-body-secondary tabular-nums">
                      +₱ {room.price.toLocaleString("en-PH")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Conditional Extra Detailing Add-Ons (Hidden Figma Layer) */}
          {selectedAddOnItems.length > 0 && (
            <div className="mt-[var(--space-4)] flex w-full flex-col gap-[var(--space-4)]">
              <p className="type-body-sm text-text-body-secondary">
                Extra Detailing Add-Ons:
              </p>
              <ul className="flex w-full flex-col gap-[var(--space-4)] pl-[var(--space-16)]">
                {selectedAddOnItems.map((addon) => (
                  <li
                    key={addon.id}
                    className="flex w-full items-baseline justify-between gap-[var(--space-12)]"
                  >
                    <span className="type-body-sm text-text-body-secondary">
                      {addon.label}
                    </span>
                    <span className="type-body-sm shrink-0 whitespace-nowrap text-text-body-secondary tabular-nums">
                      +₱ {addon.price.toLocaleString("en-PH")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-border-secondary/60"
      />

      {/* Block 2: DATE & ARRIVAL WINDOW */}
      <div className="flex w-full flex-col gap-[var(--space-8)]">
        <div className="flex w-full items-center justify-between gap-[var(--space-12)]">
          <h4 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
            DATE &amp; ARRIVAL WINDOW
          </h4>
          <button
            type="button"
            onClick={() => onEditStep(2)}
            className="type-body-sm shrink-0 cursor-pointer rounded-2 font-bold text-text-primary underline underline-offset-2 transition-colors duration-150 hover:text-text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            Edit
          </button>
        </div>

        <div className="flex w-full flex-col gap-[var(--space-4)]">
          <div className="flex w-full flex-wrap items-center gap-x-[var(--space-8)] gap-y-[var(--space-4)]">
            <span className="type-body-sm font-bold text-text-primary tabular-nums">
              {formattedDate}
            </span>
            {selectedTimeSlot && (
              <>
                <DotSeparator />
                <span className="type-body-sm font-bold text-text-primary tabular-nums">
                  {selectedTimeSlot}
                </span>
              </>
            )}
          </div>

          {estimatedFinish && (
            <p className="type-body-sm pl-[var(--space-16)] text-text-body-secondary tabular-nums">
              Estimated finish ~ {estimatedFinish} (Philippine Time, PHT)
            </p>
          )}
        </div>
      </div>

      {/* Divider */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-border-secondary/60"
      />

      {/* Block 3: CONTACT & ADDRESS */}
      <div className="flex w-full flex-col gap-[var(--space-8)]">
        <div className="flex w-full items-center justify-between gap-[var(--space-12)]">
          <h4 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
            CONTACT &amp; ADDRESS
          </h4>
          <button
            type="button"
            onClick={() => onEditStep(3)}
            className="type-body-sm shrink-0 cursor-pointer rounded-2 font-bold text-text-primary underline underline-offset-2 transition-colors duration-150 hover:text-text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            Edit
          </button>
        </div>

        <div className="flex w-full flex-col gap-[var(--space-4)]">
          <div className="flex w-full flex-wrap items-center gap-x-[var(--space-8)] gap-y-[var(--space-4)]">
            <span className="type-body-sm font-bold text-text-primary">
              {contactDetails.fullName.trim()}
            </span>
            <DotSeparator />
            <span className="type-body-sm break-all font-bold text-text-primary">
              {contactDetails.email.trim()}
            </span>
            <DotSeparator />
            <span className="type-body-sm font-bold whitespace-nowrap text-text-primary tabular-nums">
              +63 {contactDetails.mobileNumber.trim()}
            </span>
          </div>

          <div className="flex w-full flex-col gap-[var(--space-4)] pl-[var(--space-16)]">
            {formattedAddress && (
              <p className="type-body-sm text-text-body-secondary">
                {formattedAddress}
              </p>
            )}

            {trimmedLandmark && (
              <p className="type-body-sm text-text-body-secondary">
                Landmark: {trimmedLandmark}
              </p>
            )}

            {accessOption && (
              <p className="type-body-sm text-text-body-secondary">
                Access: {accessOption.title}
              </p>
            )}

            {trimmedNotes && (
              <p className="type-body-sm text-text-body-secondary">
                Instructions: {trimmedNotes}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
