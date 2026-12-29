"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import {
  CalendarCheck,
  Check,
  CheckCircle,
  ClipboardText,
  Clock,
  Copy,
  DownloadSimple,
  IdentificationCard,
  Sparkle,
} from "@phosphor-icons/react";
import { getExtraRoomsForCategory } from "@/components/booking/Accordion";
import type { AddressDetailsState } from "@/components/booking/AddressSection";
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

const PAYMENT_SHORT_LABELS: Record<PaymentMethod, string> = {
  gcash: "GCash",
  maya: "Maya",
  card: "Card",
};

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

const CONFETTI_BRAND_COLORS = [
  "#c5f7d1",
  "#77c78d",
  "#00d089",
  "#00a86e",
  "#fcbc0c",
  "#fff399",
  "#1d293d",
  "#5b78a8",
];

function formatPeso(amount: number): string {
  return `₱${Math.abs(amount).toLocaleString("en-PH")}`;
}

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

export interface BookingConfirmationStateProps {
  isCustomQuote: boolean;
  bookingReference: string;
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
  paymentMethod: PaymentMethod | null;
  quoteDeliveryChannel: QuoteDeliveryChannel | null;
  estimatedTotal: number;
  dueToday: number;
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
  selectedAddOns,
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

  useEffect(() => {
    const fireSideCannons = (particleCount: number) => {
      void confetti({
        particleCount,
        angle: 60,
        spread: 55,
        startVelocity: 45,
        origin: { x: 0, y: 0.65 },
        colors: CONFETTI_BRAND_COLORS,
        disableForReducedMotion: true,
        zIndex: 60,
      });
      void confetti({
        particleCount,
        angle: 120,
        spread: 55,
        startVelocity: 45,
        origin: { x: 1, y: 0.65 },
        colors: CONFETTI_BRAND_COLORS,
        disableForReducedMotion: true,
        zIndex: 60,
      });
    };

    const timerIds: number[] = [
      window.setTimeout(() => fireSideCannons(24), 80),
      window.setTimeout(() => fireSideCannons(18), 320),
      window.setTimeout(() => fireSideCannons(14), 560),
    ];

    return () => {
      timerIds.forEach((id) => window.clearTimeout(id));
      confetti.reset();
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

  const handleDownloadReceipt = () => {
    const originalTitle = document.title;
    document.title = isCustomQuote
      ? `CleanEZ-Quote-${bookingReference}`
      : `CleanEZ-Receipt-${bookingReference}`;
    window.print();
    document.title = originalTitle;
  };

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
  const frequencyOrState = isTurnover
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

  const selectedExtraRoomItems = getExtraRoomsForCategory(category).items.filter(
    (room) => spaceDetails.selectedExtraRoomIds.includes(room.id)
  );
  const selectedAddOnItems = EXTRA_DETAILING_OPTIONS[category].filter((addon) =>
    selectedAddOns.includes(addon.id)
  );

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
  const trimmedLandmark = addressDetails.landmark.trim();
  const trimmedNotes = propertyAccess.specialInstructions.trim();

  const accessOption = PROPERTY_ACCESS_OPTIONS.find(
    (opt) => opt.id === propertyAccess.accessMethod
  );
  const paymentOption = PAYMENT_METHOD_OPTIONS.find(
    (opt) => opt.id === paymentMethod
  );
  const paymentShortLabel = paymentMethod
    ? PAYMENT_SHORT_LABELS[paymentMethod]
    : "Online Payment";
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
    <>
      {/* Screen-Only Confirmation View */}
      <div
        className={`mx-auto flex w-full max-w-2xl flex-col gap-[var(--space-24)] px-[var(--space-20)] lg:px-0 print:hidden ${className}`}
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
          <div className="inline-flex items-center gap-[var(--space-8)] rounded-4 border border-[var(--primitive-brand-mint-500)] bg-surface-primary-mint px-[var(--space-12)] py-[var(--space-8)] sm:gap-[var(--space-12)] sm:px-[var(--space-16)]">
            <div className="flex items-center gap-[var(--space-4)] whitespace-nowrap sm:gap-[var(--space-8)]">
              <span className="type-body-sm text-text-body-secondary">
                <span className="sm:hidden">Ref:</span>
                <span className="hidden sm:inline">Reference:</span>
              </span>
              <span className="type-body-regular font-bold whitespace-nowrap text-text-primary tabular-nums">
                {bookingReference}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyReference}
              aria-label={
                copied ? "Reference copied" : "Copy booking reference"
              }
              className="type-body-sm inline-flex shrink-0 cursor-pointer items-center gap-[var(--space-4)] rounded-4 px-[var(--space-8)] py-[var(--space-4)] font-bold whitespace-nowrap text-text-primary transition-colors duration-150 hover:bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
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

        {/* Compact 1-Row Summary Strip */}
        <div
          style={{ animationDelay: "120ms" }}
          className="animate-fade-up grid w-full grid-cols-1 divide-y divide-border-primary rounded-12 bg-surface-secondary shadow-xs md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {isCustomQuote ? (
            <>
              {/* Column 1: SERVICE */}
              <div className="flex min-w-0 flex-col gap-[var(--space-4)] p-[var(--space-20)]">
                <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                  Service
                </h2>
                <p className="type-body-sm font-bold text-text-primary">
                  {SERVICE_DISPLAY_NAMES[category]}
                </p>
                <p className="type-body-sm text-text-body-secondary">
                  {tierConfig.title}
                </p>
              </div>

              {/* Column 2: PREFERRED SCHEDULE */}
              <div className="flex min-w-0 flex-col gap-[var(--space-4)] p-[var(--space-20)]">
                <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                  Preferred Schedule
                </h2>
                <p className="type-body-sm font-bold text-text-primary tabular-nums">
                  {formattedDate}
                </p>
                <p className="type-body-sm text-text-body-secondary tabular-nums">
                  {selectedTimeSlot ?? "—"}
                </p>
              </div>

              {/* Column 3: QUOTE DELIVERY */}
              <div className="flex min-w-0 flex-col gap-[var(--space-4)] p-[var(--space-20)]">
                <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                  Quote Delivery
                </h2>
                <p className="type-body-sm font-bold text-text-primary">
                  {channelLabel}
                </p>
                <p className="type-body-sm min-w-0 truncate text-text-body-secondary">
                  {channelDestination}
                </p>
                <p className="type-body-tiny text-text-body-secondary">
                  Within 2 hours
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Column 1: SCHEDULE */}
              <div className="flex min-w-0 flex-col gap-[var(--space-4)] p-[var(--space-20)]">
                <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                  Schedule
                </h2>
                <p className="type-body-sm font-bold text-text-primary tabular-nums">
                  {formattedDate}
                </p>
                <p className="type-body-sm text-text-body-secondary tabular-nums">
                  {selectedTimeSlot ?? "—"} • ~{formattedHours} hrs
                </p>
              </div>

              {/* Column 2: DEPOSIT PAID */}
              <div className="flex min-w-0 flex-col gap-[var(--space-4)] p-[var(--space-20)]">
                <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                  Deposit Paid
                </h2>
                <div className="flex flex-wrap items-center gap-[var(--space-8)]">
                  <span className="type-body-regular font-heading font-bold text-text-primary tabular-nums">
                    {formatPeso(dueToday)}
                  </span>
                  <span className="type-body-tiny inline-flex items-center gap-[var(--space-4)] rounded-full bg-surface-primary-mint px-[var(--space-8)] py-[var(--space-2)] font-bold text-text-primary">
                    <CheckCircle
                      size={13}
                      weight="fill"
                      aria-hidden="true"
                      className="text-icon-brand"
                    />
                    Paid
                  </span>
                </div>
                <p className="type-body-sm text-text-body-secondary">
                  via {paymentShortLabel}
                </p>
              </div>

              {/* Column 3: REMAINING BALANCE */}
              <div className="flex min-w-0 flex-col gap-[var(--space-4)] p-[var(--space-20)]">
                <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
                  Remaining Balance
                </h2>
                <p className="type-body-regular font-heading font-bold text-text-primary tabular-nums">
                  {formatPeso(remainingBalance)}
                </p>
                <p className="type-body-sm text-text-body-secondary">
                  Collected after walkthrough
                </p>
              </div>
            </>
          )}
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
            onClick={handleDownloadReceipt}
            leftIcon={
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
            }
            className="w-full rounded-12 sm:flex-1"
          >
            {isCustomQuote ? "Download Quote Summary" : "Download Receipt"}
          </Button>
        </div>
      </div>

      {/* Print-Only Branded CleanEZ Itemized Receipt */}
      <article className="hidden w-full bg-surface-secondary text-text-primary print:block">
        <div className="mx-auto flex w-full max-w-[680px] flex-col gap-[var(--space-24)] p-[var(--space-24)]">
          {/* Print Header */}
          <div className="flex items-start justify-between border-b border-border-secondary pb-[var(--space-16)]">
            <div className="flex flex-col gap-[var(--space-4)]">
              <p className="type-h4 text-text-primary">CleanEZ</p>
              <p className="type-body-sm text-text-body-secondary">
                {isCustomQuote ? "Custom Quote Summary" : "Booking Receipt"}
              </p>
            </div>
            <div className="flex flex-col items-end gap-[var(--space-4)] text-right">
              <p className="type-body-sm font-bold text-text-primary tabular-nums">
                Ref: {bookingReference}
              </p>
              <p className="type-body-tiny text-text-body-secondary tabular-nums">
                Scheduled: {formattedDate}
              </p>
            </div>
          </div>

          {/* 1. Service & Space */}
          <div className="flex flex-col gap-[var(--space-8)] border-b border-border-primary pb-[var(--space-16)]">
            <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
              Service &amp; Space
            </h2>
            <p className="type-body-regular font-bold text-text-primary">
              {SERVICE_DISPLAY_NAMES[category]} • {tierConfig.title} •{" "}
              {frequencyOrState}
            </p>
            <p className="type-body-sm text-text-body-secondary tabular-nums">
              {propertyTabLabel} • {formattedSqm} • {roomIndicators.join(" • ")}
            </p>
            <p className="type-body-sm text-text-body-secondary tabular-nums">
              Assigned Crew: {pluralize(cleaners, "Cleaner")} • ~{formattedHours}{" "}
              hrs
            </p>

            {selectedExtraRoomItems.length > 0 && (
              <div className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <p className="type-body-sm font-bold text-text-primary">
                  {isCommercial ? "Specialized Facility Zones" : "Extra Rooms"}
                </p>
                <ul className="flex flex-col gap-[var(--space-2)] pl-[var(--space-16)]">
                  {selectedExtraRoomItems.map((room) => (
                    <li
                      key={room.id}
                      className="type-body-sm flex items-baseline justify-between text-text-body-secondary"
                    >
                      <span>{room.label}</span>
                      <span className="tabular-nums">
                        +₱ {room.price.toLocaleString("en-PH")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedAddOnItems.length > 0 && (
              <div className="mt-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
                <p className="type-body-sm font-bold text-text-primary">
                  Extra Detailing Add-Ons
                </p>
                <ul className="flex flex-col gap-[var(--space-2)] pl-[var(--space-16)]">
                  {selectedAddOnItems.map((addon) => (
                    <li
                      key={addon.id}
                      className="type-body-sm flex items-baseline justify-between text-text-body-secondary"
                    >
                      <span>{addon.label}</span>
                      <span className="tabular-nums">
                        +₱ {addon.price.toLocaleString("en-PH")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 2. Schedule */}
          <div className="flex flex-col gap-[var(--space-4)] border-b border-border-primary pb-[var(--space-16)]">
            <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
              Schedule
            </h2>
            <p className="type-body-regular font-bold text-text-primary tabular-nums">
              {formattedDate} • {selectedTimeSlot ?? "—"}
            </p>
            {estimatedFinish && (
              <p className="type-body-sm text-text-body-secondary tabular-nums">
                Estimated finish ~ {estimatedFinish} (Philippine Time, PHT)
              </p>
            )}
          </div>

          {/* 3. Contact & Address */}
          <div className="flex flex-col gap-[var(--space-4)] border-b border-border-primary pb-[var(--space-16)]">
            <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
              Contact &amp; Address
            </h2>
            <p className="type-body-regular font-bold text-text-primary">
              {contactDetails.fullName.trim()} • {contactDetails.email.trim()} •
              +63 {contactDetails.mobileNumber.trim()}
            </p>
            <p className="type-body-sm text-text-body-secondary">
              {formattedAddress}
            </p>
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

          {/* 4. Payment / Quote Breakdown */}
          <div className="flex flex-col gap-[var(--space-8)]">
            <h2 className="type-body-tiny font-bold tracking-wider uppercase text-text-body-secondary">
              {isCustomQuote ? "Quote Delivery" : "Payment Breakdown"}
            </h2>
            {isCustomQuote ? (
              <div className="flex flex-col gap-[var(--space-4)]">
                <p className="type-body-sm text-text-primary">
                  Channel:{" "}
                  <span className="font-bold">
                    {channelLabel} ({channelDestination})
                  </span>
                </p>
                <p className="type-body-sm text-text-body-secondary">
                  Status: No payment charged yet — tailored proposal within 2
                  hours.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-[var(--space-4)]">
                <div className="type-body-sm flex items-baseline justify-between">
                  <span className="text-text-body-secondary">
                    Payment Method
                  </span>
                  <span className="font-bold text-text-primary">
                    {paymentOption?.title ?? paymentShortLabel}
                  </span>
                </div>
                <div className="type-body-sm flex items-baseline justify-between">
                  <span className="text-text-body-secondary">
                    Estimated Total
                  </span>
                  <span className="font-heading font-bold text-text-primary tabular-nums">
                    {formatPeso(estimatedTotal)}
                  </span>
                </div>
                <div className="type-body-sm flex items-center justify-between">
                  <span className="text-text-body-secondary">
                    Reservation Deposit (50%)
                  </span>
                  <span className="inline-flex items-center gap-[var(--space-8)]">
                    <span className="font-heading font-bold text-text-primary tabular-nums">
                      {formatPeso(dueToday)}
                    </span>
                    <span className="type-body-tiny rounded-full bg-surface-accent px-[var(--space-8)] py-[var(--space-2)] font-bold text-text-primary">
                      PAID
                    </span>
                  </span>
                </div>
                <div className="type-body-sm flex items-baseline justify-between">
                  <span className="text-text-body-secondary">
                    Remaining Balance (collected after walkthrough)
                  </span>
                  <span className="font-heading font-bold text-text-primary tabular-nums">
                    {formatPeso(remainingBalance)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
