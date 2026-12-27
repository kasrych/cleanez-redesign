"use client";

import type { ReactNode } from "react";

export interface SelectionCardProps {
  title: string;
  description?: string;
  selected: boolean;
  onSelect: () => void;
  includedLabel?: string | boolean;
  priceAdjustment?: string;
  badge?: string | boolean;
  icon?: ReactNode;
  disabled?: boolean;
  role?: "radio" | "checkbox";
  className?: string;
}

export default function SelectionCard({
  title,
  description,
  selected,
  onSelect,
  includedLabel,
  priceAdjustment,
  badge,
  icon,
  disabled = false,
  role = "radio",
  className = "",
}: SelectionCardProps) {
  const includedText =
    includedLabel === true
      ? "Included"
      : typeof includedLabel === "string" && includedLabel.trim() !== ""
        ? includedLabel
        : null;

  const badgeText =
    badge === true
      ? "Popular"
      : typeof badge === "string" && badge.trim() !== ""
        ? badge
        : null;

  const hasRightMeta = Boolean(includedText || priceAdjustment);

  const stateClasses = disabled
    ? "cursor-not-allowed border-border-disabled bg-surface-disabled opacity-60"
    : selected
      ? "cursor-pointer border-border-brand-navy bg-surface-primary-mint ring-1 ring-inset ring-border-brand-navy"
      : "cursor-pointer border-border-secondary bg-surface-secondary lg:hover:border-border-brand-navy/60";

  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      disabled={disabled}
      onClick={() => {
        if (!disabled) onSelect();
      }}
      className={`relative flex h-full w-full flex-col items-start gap-[var(--space-16)] overflow-visible rounded-4 border p-[var(--booking-card-padding)] text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${stateClasses} ${className}`}
    >
      {/* Optional Floating Badge (straddles top-right border edge) */}
      {badgeText && (
        <span
          aria-hidden="true"
          className="type-body-tiny pointer-events-none absolute -top-3 right-[var(--space-16)] z-10 inline-flex items-center justify-center rounded-full bg-surface-accent px-[var(--space-12)] py-[var(--space-2)] font-bold whitespace-nowrap text-text-primary select-none"
        >
          {badgeText}
        </span>
      )}

      {/* Top Row: Radio Indicator (+ Optional Icon) & Optional Included / Price Meta */}
      <div className="flex w-full items-center justify-between gap-[var(--space-12)]">
        <div className="flex shrink-0 items-center gap-[var(--space-12)]">
          {/* Circular Selection Indicator */}
          <span
            aria-hidden="true"
            className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-secondary transition-colors duration-200 ${
              selected
                ? "border-2 border-border-brand-navy"
                : "border border-border-secondary"
            }`}
          >
            {selected && (
              <span className="size-2.5 rounded-full bg-icon-brand" />
            )}
          </span>

          {/* Optional Icon Slot (matches hidden icon placeholder in Figma) */}
          {icon && (
            <span
              aria-hidden="true"
              className={`inline-flex size-8 shrink-0 items-center justify-center rounded-8 transition-colors duration-200 [&>svg]:size-5 ${
                selected
                  ? "bg-surface-accent text-icon-primary"
                  : "bg-surface-primary-hover text-icon-primary"
              }`}
            >
              {icon}
            </span>
          )}
        </div>

        {hasRightMeta && (
          <div className="flex flex-wrap items-center justify-end gap-x-[var(--space-12)] gap-y-[var(--space-4)]">
            {includedText && (
              <span className="type-body-sm font-bold whitespace-nowrap text-text-accent">
                {includedText}
              </span>
            )}
            {priceAdjustment && (
              <span className="type-body-sm font-heading font-bold whitespace-nowrap text-text-primary tabular-nums">
                {priceAdjustment}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Title & Optional Description */}
      <div className="flex w-full flex-col items-start gap-[var(--space-4)]">
        <span className="type-body-md w-full font-bold text-text-primary">
          {title}
        </span>
        {description && (
          <span className="type-body-sm w-full text-text-body-secondary">
            {description}
          </span>
        )}
      </div>
    </button>
  );
}
