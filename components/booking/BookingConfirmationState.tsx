"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarCheck,
  Check,
  CheckCircle,
  ClipboardText,
  Clock,
  Copy,
  IdentificationCard,
  Sparkle,
} from "@phosphor-icons/react";
import type { AddressDetailsState } from "@/components/booking/AddressSection";
import {
  CLEANING_TYPE_CONFIG,
  type CleaningTier,
  type ServiceCategory,
} from "@/components/booking/CleaningTypeSelector";
import type { ContactDetailsState } from "@/components/booking/ContactDetailsSection";
import {
  FURNISHING_STATE_OPTIONS,
  VISIT_FREQUENCY_OPTIONS,
  type FurnishingState,
  type VisitFrequency,
} from "@/components/booking/FrequencyOrFurnishingSection";
import {
  PAYMENT_METHOD_OPTIONS,
  type PaymentMethod,
  type QuoteDeliveryChannel,
} from "@/components/booking/PaymentOrQuoteSection";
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
import Button from "@/components/ui/Button";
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

const CHANNEL_DISPLAY_NAMES: Record<QuoteDeliveryChannel, string> = {
  email: "Email",
  viber: "Viber",
  sms: "SMS",
};

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatPeso(amount: number): string {
  return `₱${Math.abs(amount).toLocaleString("en-PH")}`;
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

export interface BookingConfirmationStateProps {
  isCustomQuote: boolean;
  bookingReference: string;
  category: ServiceCategory;
  selectedTier: CleaningTier;
  spaceDetails: SpaceDetailsState;
  visitFrequency: VisitFrequency;
  furnishingState: FurnishingState;
  recommendedAssignment: string;
  selectedDate: Date | null;
  selectedTimeSlot: string | null;
  contactDetails: ContactDetailsState;
  addressDetails: AddressDetailsState;
  propertyAccess: PropertyAccessState;
  paymentMethod: PaymentMethod | null;
  quoteDeliveryChannel: QuoteDeliveryChannel | null;
  estimatedTotal: number;
  dueToday: number;
  onBookAnother: () => void;
  className?: string;
}

export default function BookingConfirmationState({
  isCustomQuote,
  bookingReference,
  category,
  selectedTier,
  spaceDetails,
  visitFrequency,
  furnishingState,
  recommendedAssignment,
  selectedDate,
  selectedTimeSlot,
  contactDetails,
  addressDetails,
  propertyAccess,
  paymentMethod,
  quoteDeliveryChannel,
  estimatedTotal,
  dueToday,
  onBookAnother,
  className = "",
}: BookingConfirmationStateProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyReference = async () => {
    try {
      await navigator.clipboard.writeText(bookingReference);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Clipboard API unavailable — fail silently
    }
  };

  const isTurnover = category === "move-in-out";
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
  const frequencyOrState = isTurnover
    ? furnishingOption.title
    : FREQUENCY_DISPLAY_NAMES[frequencyOption.id];

  const spaceConfig = SPACE_DETAILS_CONFIG[category];
  const formattedSqm =
    spaceDetails.floorArea >= spaceConfig.floorArea.max
      ? `${spaceConfig.floorArea.max}+ sqm`
      : `${spaceDetails.floorArea} sqm`;

  const { cleaners, durationHours } = parseAssignmentEstimate(
    recommendedAssignment
  );
  const formattedHours = Number.isInteger(durationHours)
    ? String(durationHours)
    : durationHours.toFixed(1);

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
  const paymentOption = PAYMENT_METHOD_OPTIONS.find(
    (opt) => opt.id === paymentMethod
  );
  const channelLabel = quoteDeliveryChannel
    ? CHANNEL_DISPLAY_NAMES[quoteDeliveryChannel]
    : "Email";
  const channelDestination =
    quoteDeliveryChannel === "email"
      ? contactDetails.email.trim()
      : `+63 ${contactDetails.mobileNumber.trim()}`;

  const remainingBalance = Math.max(0, estimatedTotal - dueToday);

  const nextSteps = isCustomQuote
    ? [
        {
          icon: <ClipboardText size={20} weight="regular" aria-hidden="true" />,
          title: "Dispatch reviews your space",
          body: "Our specialists assess your floor area and requirements.",
        },
        {
          icon: <Clock size={20} weight="regular" aria-hidden="true" />,
          title: "Proposal sent within 2 hours",
          body: `Delivered straight to your ${channelLabel}.`,
        },
        {
          icon: <CalendarCheck size={20} weight="regular" aria-hidden="true" />,
          title: "Approve to lock in your crew",
          body: "Your 50% deposit is only due once you approve.",
        },
      ]
    : [
        {
          icon: (
            <IdentificationCard size={20} weight="regular" aria-hidden="true" />
          ),
          title: "Crew IDs emailed before arrival",
          body: "We'll send your assigned team's details ahead of time.",
        },
        {
          icon: <Sparkle size={20} weight="regular" aria-hidden="true" />,
          title: "Crew arrives in your window",
          body: "All vacuums, mops, and eco-safe supplies included.",
        },
        {
          icon: <CheckCircle size={20} weight="regular" aria-hidden="true" />,
          title: "Walkthrough & remaining balance",
          body: "Settle the remaining 50% only after your walkthrough.",
        },
      ];

  return (
    <div
      className={`mx-auto flex w-full max-w-2xl flex-col gap-[var(--space-24)] px-[var(--space-20)] lg:px-0 ${className}`}
    >
      {/* Top Success Hero */}
      <div className="flex w-full flex-col items-center gap-[var(--space-16)] text-center">
        {/* Animated Badge */}
        <div className="relative flex size-20 items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-pulse-ring absolute inset-0 rounded-full bg-surface-accent"
          />
          <span className="animate-scale-pop relative z-10 inline-flex size-16 items-center justify-center rounded-full bg-icon-brand text-text-on-primary shadow-sm">
            <svg
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="size-8"
            >
              <path
                d="M6.5 14.5L11.5 19.5L21.5 9.5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-draw-check"
              />
            </svg>
          </span>
        </div>

        <div className="flex flex-col items-center gap-[var(--space-8)]">
          <h1 className="type-h3 text-text-primary">
            {isCustomQuote ? "Custom quote requested!" : "Booking confirmed!"}
          </h1>
          <p className="type-body-regular max-w-lg text-text-body-secondary">
            {isCustomQuote
              ? `Our team will send your tailored proposal via ${channelLabel} within 2 hours.`
              : `Your reservation deposit is paid. We sent your receipt to ${contactDetails.email.trim()}.`}
          </p>
        </div>

        {/* Copyable Booking Reference Pill */}
        <div className="inline-flex items-center gap-[var(--space-12)] rounded-4 border border-border-secondary bg-surface-primary-mint px-[var(--space-16)] py-[var(--space-8)]">
          <div className="flex items-center gap-[var(--space-8)]">
            <span className="type-body-sm text-text-body-secondary">
              Reference:
            </span>
            <span className="type-body-regular font-bold text-text-primary tabular-nums">
              {bookingReference}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyReference}
            aria-label={
              copied ? "Reference copied" : "Copy booking reference"
            }
            className="type-body-sm inline-flex cursor-pointer items-center gap-[var(--space-4)] rounded-4 px-[var(--space-8)] py-[var(--space-4)] font-bold text-text-primary transition-colors duration-150 hover:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            {copied ? (
              <>
                <Check
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="text-icon-brand"
                />
                <span className="text-text-accent">Copied</span>
              </>
            ) : (
              <>
                <Copy size={15} weight="regular" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Staggered Booking Receipt Card */}
      <div
        style={{ animationDelay: "120ms" }}
        className="animate-fade-up grid w-full grid-cols-1 gap-[var(--space-20)] rounded-12 border border-border-secondary bg-surface-secondary p-[var(--booking-card-padding)] shadow-xs md:grid-cols-2"
      >
        {/* 1. Service & Package */}
        <div className="flex flex-col gap-[var(--space-4)]">
          <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
            Service &amp; Package
          </h2>
          <p className="type-body-sm font-bold text-text-primary">
            {SERVICE_DISPLAY_NAMES[category]} • {tierConfig.title}
          </p>
          <p className="type-body-sm text-text-body-secondary tabular-nums">
            {frequencyOrState} • {formattedSqm}
          </p>
          <p className="type-body-sm text-text-body-secondary tabular-nums">
            {cleaners} {cleaners === 1 ? "Cleaner" : "Cleaners"} • ~{" "}
            {formattedHours} hrs
          </p>
        </div>

        {/* 2. Schedule */}
        <div className="flex flex-col gap-[var(--space-4)]">
          <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
            Schedule
          </h2>
          <p className="type-body-sm font-bold text-text-primary tabular-nums">
            {formattedDate}
          </p>
          {selectedTimeSlot && (
            <p className="type-body-sm text-text-body-secondary tabular-nums">
              Arrival: {selectedTimeSlot}
            </p>
          )}
          {estimatedFinish && (
            <p className="type-body-sm text-text-body-secondary tabular-nums">
              Est. finish ~ {estimatedFinish} (PHT)
            </p>
          )}
        </div>

        {/* 3. Location & Access */}
        <div className="flex flex-col gap-[var(--space-4)] border-t border-border-primary pt-[var(--space-16)]">
          <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
            Location &amp; Access
          </h2>
          <p className="type-body-sm font-bold text-text-primary">
            {formattedAddress}
          </p>
          {accessOption && (
            <p className="type-body-sm text-text-body-secondary">
              Access: {accessOption.title}
            </p>
          )}
        </div>

        {/* 4. Payment Status OR Quote Delivery */}
        <div className="flex flex-col gap-[var(--space-8)] border-t border-border-primary pt-[var(--space-16)]">
          {isCustomQuote ? (
            <>
              <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                Quote Delivery
              </h2>
              <div className="flex flex-col gap-[var(--space-4)]">
                <p className="type-body-sm font-bold text-text-primary">
                  {channelLabel}
                </p>
                <p className="type-body-sm break-all text-text-body-secondary">
                  {channelDestination}
                </p>
              </div>
              <span className="type-body-tiny inline-flex w-fit items-center rounded-full bg-surface-primary-hover px-[var(--space-12)] py-[var(--space-2)] font-bold text-text-body-secondary">
                No payment charged yet
              </span>
            </>
          ) : (
            <>
              <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                Payment Status
              </h2>
              <div className="flex flex-col gap-[var(--space-4)]">
                {paymentOption && (
                  <p className="type-body-sm text-text-body-secondary">
                    Method:{" "}
                    <span className="font-bold text-text-primary">
                      {paymentOption.title}
                    </span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                  <span className="type-body-sm text-text-body-secondary">
                    Deposit Paid:
                  </span>
                  <span className="type-body-sm font-heading font-bold text-text-primary tabular-nums">
                    {formatPeso(dueToday)}
                  </span>
                  <span className="type-body-tiny inline-flex items-center gap-[var(--space-4)] rounded-full bg-surface-accent px-[var(--space-8)] py-[var(--space-2)] font-bold text-text-primary">
                    <CheckCircle
                      size={13}
                      weight="fill"
                      aria-hidden="true"
                      className="text-icon-brand"
                    />
                    Paid
                  </span>
                </div>

                <p className="type-body-sm text-text-body-secondary tabular-nums">
                  Remaining Balance:{" "}
                  <span className="font-heading font-bold text-text-primary">
                    {formatPeso(remainingBalance)}
                  </span>{" "}
                  <span>(Collected after walkthrough)</span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* What Happens Next Strip */}
      <div
        style={{ animationDelay: "240ms" }}
        className="animate-fade-up flex w-full flex-col gap-[var(--space-16)] rounded-12 border border-border-primary bg-surface-secondary p-[var(--booking-card-padding)]"
      >
        <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
          What happens next
        </h2>

        <ol className="grid w-full grid-cols-1 gap-[var(--space-16)] md:grid-cols-3">
          {nextSteps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-row items-start gap-[var(--space-12)] md:flex-col md:gap-[var(--space-8)]"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-primary-mint text-icon-primary">
                {step.icon}
              </span>
              <div className="flex min-w-0 flex-col gap-[var(--space-2)]">
                <p className="type-body-sm font-bold text-text-primary">
                  {index + 1}. {step.title}
                </p>
                <p className="type-body-tiny text-text-body-secondary">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Bottom Actions */}
      <div
        style={{ animationDelay: "320ms" }}
        className="animate-fade-up flex w-full flex-col gap-[var(--space-12)] sm:flex-row sm:items-center"
      >
        <Button
          variant="primary"
          size="lg"
          href="/"
          className="w-full rounded-12 sm:flex-1"
        >
          Back to Home
        </Button>

        <Button
          type="button"
          variant="tertiary"
          size="lg"
          onClick={onBookAnother}
          className="w-full rounded-12 sm:flex-1"
        >
          Book Another Cleaning
        </Button>
      </div>
    </div>
  );
}
