"use client";

import { useEffect, useId, useState } from "react";
import { CaretUp, Check } from "@phosphor-icons/react";
import CornerCircles from "@/components/ui/CornerCircles";

export type QuoteLineItem = {
  label: string;
  amount: number;
};

export interface LiveQuoteSummaryProps {
  mode: "empty" | "default" | "custom";
  frequencyLabel: string;
  baseRate: number;
  extraRoomsTotal?: number;
  addOnsTotal?: number;
  unitCondition?: QuoteLineItem | null;
  stepOneUpgrade?: QuoteLineItem | null;
  discount?: QuoteLineItem | null;
  subtotalBeforeDiscount?: number;
  estimatedTotal: number;
  dueToday: number;
  className?: string;
}

const REASSURANCE_PERKS = [
  "All equipment and eco-safe supplies included",
  "Free rescheduling up to 24 hours before arrival",
  "Backed by our 24-hour free re-clean guarantee",
] as const;

function formatPeso(amount: number): string {
  return `₱${Math.abs(amount).toLocaleString("en-PH")}`;
}

type QuoteBreakdownProps = Pick<
  LiveQuoteSummaryProps,
  | "mode"
  | "baseRate"
  | "extraRoomsTotal"
  | "addOnsTotal"
  | "unitCondition"
  | "stepOneUpgrade"
  | "discount"
  | "subtotalBeforeDiscount"
  | "estimatedTotal"
  | "dueToday"
>;

function QuoteBreakdown({
  mode,
  baseRate,
  extraRoomsTotal = 0,
  addOnsTotal = 0,
  unitCondition,
  stepOneUpgrade,
  discount,
  subtotalBeforeDiscount,
  estimatedTotal,
  dueToday,
}: QuoteBreakdownProps) {
  const isCustom = mode === "custom";
  const showStrikethrough =
    !isCustom &&
    discount != null &&
    subtotalBeforeDiscount !== undefined &&
    subtotalBeforeDiscount > estimatedTotal;

  return (
    <div className="flex w-full flex-col gap-[var(--space-12)]">
      {/* Receipt Line Items */}
      <dl className="flex w-full flex-col gap-[var(--space-4)]">
        <div className="flex items-baseline justify-between gap-[var(--space-16)]">
          <dt className="type-body-sm text-text-body-secondary">Base Rate</dt>
          <dd
            className={`type-body-sm font-bold text-text-primary tabular-nums ${
              isCustom ? "" : "font-heading"
            }`}
          >
            {isCustom ? "Custom Assessment" : formatPeso(baseRate)}
          </dd>
        </div>

        {/* Conditional Receipt Item 2: Step 1 2nd Card Upgrade */}
        {stepOneUpgrade && (
          <div className="flex items-baseline justify-between gap-[var(--space-16)]">
            <dt className="type-body-sm text-text-body-secondary">
              {stepOneUpgrade.label}
            </dt>
            <dd className="type-body-sm font-heading font-bold text-text-primary tabular-nums">
              +{formatPeso(stepOneUpgrade.amount)}
            </dd>
          </div>
        )}

        {/* Conditional Receipt Item 1: Move-In / Move-Out Unit Condition */}
        {unitCondition && (
          <div className="flex items-baseline justify-between gap-[var(--space-16)]">
            <dt className="type-body-sm text-text-body-secondary">
              {unitCondition.label}
            </dt>
            <dd className="type-body-sm font-heading font-bold text-text-primary tabular-nums">
              +{formatPeso(unitCondition.amount)}
            </dd>
          </div>
        )}

        <div className="flex items-baseline justify-between gap-[var(--space-16)]">
          <dt className="type-body-sm text-text-body-secondary">Extra Rooms</dt>
          <dd className="type-body-sm font-heading font-bold text-text-primary tabular-nums">
            +{formatPeso(extraRoomsTotal)}
          </dd>
        </div>

        <div className="flex items-baseline justify-between gap-[var(--space-16)]">
          <dt className="type-body-sm text-text-body-secondary">
            Extra Detailing Add-Ons
          </dt>
          <dd className="type-body-sm font-heading font-bold text-text-primary tabular-nums">
            +{formatPeso(addOnsTotal)}
          </dd>
        </div>

        {discount && (
          <div className="flex items-baseline justify-between gap-[var(--space-16)]">
            <dt className="type-body-sm text-text-accent">{discount.label}</dt>
            <dd
              className={`type-body-sm font-bold text-text-accent tabular-nums ${
                isCustom ? "" : "font-heading"
              }`}
            >
              {isCustom ? "Applied to Quote" : `-${formatPeso(discount.amount)}`}
            </dd>
          </div>
        )}
      </dl>

      {/* Estimated Total Row */}
      <div className="flex items-baseline justify-between gap-[var(--space-12)] border-t border-border-primary pt-[var(--space-8)]">
        <span className="type-body-regular font-bold text-text-primary">
          Estimated Total
        </span>
        <div className="flex items-baseline gap-[var(--space-8)] tabular-nums">
          {showStrikethrough && (
            <span className="type-body-sm font-heading text-text-body-secondary line-through">
              {formatPeso(subtotalBeforeDiscount)}
            </span>
          )}
          <span
            className={`type-body-sm font-bold text-text-primary tabular-nums ${
              isCustom ? "" : "font-heading"
            }`}
          >
            {isCustom ? "To Be Quoted" : formatPeso(estimatedTotal)}
          </span>
        </div>
      </div>

      {/* Payment Split & Deposit Note */}
      <div className="flex w-full flex-col gap-[var(--space-8)] border-t border-border-primary pt-[var(--space-8)]">
        <div className="flex items-baseline justify-between gap-[var(--space-12)]">
          <span className="type-body-sm font-bold text-text-primary">
            {isCustom ? "Due Today" : "Due Today to Reserve (50%)"}
          </span>
          <span className="type-body-sm font-heading font-bold text-text-primary tabular-nums">
            {isCustom ? formatPeso(0) : formatPeso(dueToday)}
          </span>
        </div>

        <p className="type-body-tiny text-text-body-secondary">
          {isCustom
            ? "No payment is required today. Your 50% reservation deposit is only due once you approve your custom quote, with the remaining 50% collected after your walkthrough."
            : "Your 50% reservation deposit locks in your crew via GCash, Maya, or Card at Step 4. The remaining 50% is collected only after your walkthrough."}
        </p>
      </div>

      {/* Reassurance Checkmark List */}
      <ul className="flex w-full flex-col gap-[var(--space-8)] border-t border-border-primary pt-[var(--space-8)]">
        {REASSURANCE_PERKS.map((perk) => (
          <li
            key={perk}
            className="flex items-start gap-[var(--space-8)] text-text-body-secondary"
          >
            <Check
              size={16}
              weight="bold"
              aria-hidden="true"
              className="mt-[3px] shrink-0 text-icon-brand"
            />
            <span className="type-body-sm">{perk}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuoteEmptyBody() {
  return (
    <div className="flex w-full flex-col gap-[var(--space-16)]">
      <p className="type-body-sm text-text-body-secondary">
        Choose a cleaning type and package in Step 01 to calculate your live
        quote.
      </p>

      {/* Reassurance Checkmark List */}
      <ul className="flex w-full flex-col gap-[var(--space-8)] border-t border-border-primary pt-[var(--space-12)]">
        {REASSURANCE_PERKS.map((perk) => (
          <li
            key={perk}
            className="flex items-start gap-[var(--space-8)] text-text-body-secondary"
          >
            <Check
              size={16}
              weight="bold"
              aria-hidden="true"
              className="mt-[3px] shrink-0 text-icon-brand"
            />
            <span className="type-body-sm">{perk}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LiveQuoteSummary({
  mode,
  frequencyLabel,
  baseRate,
  extraRoomsTotal = 0,
  addOnsTotal = 0,
  unitCondition = null,
  stepOneUpgrade = null,
  discount = null,
  subtotalBeforeDiscount,
  estimatedTotal,
  dueToday,
  className = "",
}: LiveQuoteSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const drawerPanelId = useId();
  const isEmpty = mode === "empty";
  const isCustom = mode === "custom";

  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded]);

  const breakdownProps: QuoteBreakdownProps = {
    mode,
    baseRate,
    extraRoomsTotal,
    addOnsTotal,
    unitCondition,
    stepOneUpgrade,
    discount,
    subtotalBeforeDiscount,
    estimatedTotal,
    dueToday,
  };

  return (
    <>
      {/* Desktop & Tablet LG: Sticky Sidebar Card */}
      <aside
        aria-label="Live quote summary"
        className={`hidden w-full flex-col overflow-hidden rounded-12 border border-border-primary bg-surface-secondary shadow-sm lg:sticky lg:top-28 lg:flex ${className}`}
      >
        {/* Dark Navy Header with Top-Right Concentric Arcs */}
        <div className="relative flex w-full flex-col items-start gap-[var(--space-8)] overflow-hidden bg-surface-brand p-[var(--space-24)]">
          <CornerCircles
            variant="navy"
            className="absolute -top-36 -right-36 z-0 size-[320px]"
          />

          <p className="type-body-tiny relative z-10 font-bold tracking-wider uppercase text-text-secondary-on-primary">
            LIVE QUOTE SUMMARY
          </p>

          {isEmpty ? (
            <p
              aria-label="No estimate yet"
              className="type-h1 relative z-10 font-normal text-text-secondary-on-primary/50 tabular-nums"
            >
              ₱—
            </p>
          ) : isCustom ? (
            <span
              aria-label="Custom quote"
              className="relative z-10 my-[var(--space-20)] block h-1 w-12 rounded-full bg-text-accent-on-primary"
            />
          ) : (
            <p className="type-h1 relative z-10 font-normal text-text-accent-on-primary tabular-nums">
              {formatPeso(estimatedTotal)}
            </p>
          )}

          <p className="type-body-sm relative z-10 text-text-secondary-on-primary">
            {isEmpty
              ? "Select a cleaning type to see your estimate"
              : frequencyLabel}
          </p>
        </div>

        {/* Shared Receipt Breakdown or Empty Prompt */}
        <div className="w-full p-[var(--space-24)]">
          {isEmpty ? (
            <QuoteEmptyBody />
          ) : (
            <QuoteBreakdown {...breakdownProps} />
          )}
        </div>
      </aside>

      {/* Mobile & Tablet (< lg): Fixed Bottom Summary Drawer */}
      <div className="lg:hidden">
        {isExpanded && (
          <div
            aria-hidden="true"
            onClick={() => setIsExpanded(false)}
            className="fixed inset-0 z-30 bg-surface-brand/40"
          />
        )}

        <aside
          aria-label="Live quote summary"
          className="fixed inset-x-0 bottom-0 z-40 flex w-full flex-col overflow-hidden rounded-t-12 bg-surface-secondary shadow-md"
        >
          {/* Top Toggle Bar: Live Quote Summary */}
          <button
            type="button"
            aria-label="Toggle quote breakdown"
            aria-expanded={isExpanded}
            aria-controls={drawerPanelId}
            onClick={() => setIsExpanded((prev) => !prev)}
            className="flex w-full cursor-pointer flex-col items-center gap-0 bg-surface-secondary px-[var(--space-20)] pt-[var(--space-8)] pb-[var(--space-12)] text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            <span
              aria-hidden="true"
              className="h-1 w-12 rounded-full bg-surface-brand"
            />
            <span className="flex w-full items-center justify-between gap-[var(--space-12)] pt-[var(--space-4)]">
              <span className="type-body-regular font-bold text-text-primary">
                Live Quote Summary
              </span>
              <span
                aria-hidden="true"
                className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-primary-hover text-icon-primary"
              >
                <CaretUp
                  size={16}
                  weight="bold"
                  className={`transition-transform duration-200 motion-reduce:transition-none ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </span>
            </span>
          </button>

          {/* Expandable Breakdown Panel */}
          <div
            id={drawerPanelId}
            className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
              isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <div className="max-h-[60vh] overflow-y-auto border-t border-border-primary px-[var(--space-20)] py-[var(--space-20)]">
                {isEmpty ? (
                  <QuoteEmptyBody />
                ) : (
                  <QuoteBreakdown {...breakdownProps} />
                )}
              </div>
            </div>
          </div>

          {/* Pinned Dark Navy Bottom Bar */}
          <div className="relative flex w-full items-center justify-between gap-[var(--space-12)] overflow-hidden bg-surface-brand px-[var(--space-20)] py-[var(--space-12)]">
            <CornerCircles
              variant="navy"
              className="absolute -top-24 -right-24 z-0 size-[220px]"
            />

            {/* Total + Frequency (or Empty Prompt) */}
            <div className="relative z-10 flex min-w-0 flex-col items-start justify-center gap-[var(--space-2)]">
              {isEmpty ? (
                <p className="type-body-sm font-bold text-text-on-primary">
                  <span className="min-[375px]:hidden">
                    Select a cleaning type
                  </span>
                  <span className="hidden min-[375px]:inline">
                    Select a cleaning type to see your estimate
                  </span>
                </p>
              ) : (
                <>
                  {isCustom ? (
                    <span
                      aria-label="Custom quote"
                      className="my-[var(--space-8)] block h-1 w-9 rounded-full bg-text-accent-on-primary"
                    />
                  ) : (
                    <p className="type-h3 leading-none font-normal text-text-accent-on-primary tabular-nums">
                      {formatPeso(estimatedTotal)}
                    </p>
                  )}

                  <p className="type-body-tiny max-w-full truncate leading-tight text-text-secondary-on-primary">
                    {frequencyLabel}
                  </p>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
