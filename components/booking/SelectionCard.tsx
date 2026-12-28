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
  hideRadio?: boolean;
  align?: "left" | "center";
  mobileRow?: boolean;
  iconRowOnCompact?: boolean;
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
  hideRadio = false,
  align = "left",
  mobileRow = false,
  iconRowOnCompact = false,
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
  const showTopRow =
    !iconRowOnCompact && (!hideRadio || Boolean(icon) || hasRightMeta);
  const isCentered = align === "center";

  const stateClasses = disabled
    ? "cursor-not-allowed border-border-disabled bg-surface-disabled opacity-60"
    : selected
      ? "cursor-pointer border-border-brand-navy bg-surface-primary-mint ring-1 ring-inset ring-border-brand-navy"
      : "cursor-pointer border-border-primary bg-surface-secondary lg:hover:border-border-brand-navy/60";

  const layoutClasses = iconRowOnCompact
    ? "flex-row items-start gap-[var(--space-12)] p-[var(--space-16)] text-left md:flex-col md:items-start md:gap-[var(--space-16)] md:p-[var(--booking-card-padding)] lg:flex-row lg:items-start lg:gap-[var(--space-12)] lg:p-[var(--space-16)] xl:flex-col xl:items-start xl:gap-[var(--space-16)] xl:p-[var(--booking-card-padding)]"
    : mobileRow
      ? isCentered
        ? "flex-row items-center justify-between gap-[var(--space-12)] px-[var(--space-16)] py-[var(--space-12)] text-left md:flex-col md:items-center md:justify-center md:gap-[var(--space-16)] md:p-[var(--booking-card-padding)] md:text-center lg:flex-row lg:items-center lg:justify-between lg:gap-[var(--space-12)] lg:px-[var(--space-16)] lg:py-[var(--space-12)] lg:text-left xl:flex-col xl:items-center xl:justify-center xl:gap-[var(--space-16)] xl:p-[var(--booking-card-padding)] xl:text-center"
        : "flex-row items-center justify-between gap-[var(--space-12)] px-[var(--space-16)] py-[var(--space-12)] text-left md:flex-col md:items-start md:gap-[var(--space-16)] md:p-[var(--booking-card-padding)] lg:flex-row lg:items-center lg:justify-between lg:gap-[var(--space-12)] lg:px-[var(--space-16)] lg:py-[var(--space-12)] xl:flex-col xl:items-start xl:gap-[var(--space-16)] xl:p-[var(--booking-card-padding)]"
      : isCentered
        ? "flex-col items-center justify-center gap-[var(--space-16)] p-[var(--booking-card-padding)] text-center"
        : "flex-col items-start gap-[var(--space-16)] p-[var(--booking-card-padding)] text-left";

  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      disabled={disabled}
      onClick={() => {
        if (!disabled) onSelect();
      }}
      className={`relative flex h-full w-full overflow-visible rounded-4 border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${layoutClasses} ${stateClasses} ${className}`}
    >
      {/* Optional Floating Badge (straddles top-right border edge; hidden when mobileRow renders it inline) */}
      {badgeText && (
        <span
          aria-hidden="true"
          className={`type-body-tiny pointer-events-none absolute -top-3 right-[var(--space-16)] z-10 items-center justify-center rounded-full bg-surface-accent px-[var(--space-12)] py-[var(--space-2)] font-bold whitespace-nowrap text-text-primary select-none ${
            mobileRow
              ? "hidden md:inline-flex lg:hidden xl:inline-flex"
              : "inline-flex"
          }`}
        >
          {badgeText}
        </span>
      )}

      {/* Top Row: Radio Indicator (+ Optional Icon) & Optional Included / Price Meta */}
      {showTopRow && (
        <div className="flex w-full items-center justify-between gap-[var(--space-12)]">
          <div className="flex shrink-0 items-center gap-[var(--space-12)]">
            {!hideRadio && (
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
            )}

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
      )}

      {/* Title & Optional Description */}
      {iconRowOnCompact ? (
        <>
          {icon && (
            <span
              aria-hidden="true"
              className="mt-[2px] inline-flex shrink-0 items-center justify-center text-icon-primary md:mt-0 lg:mt-[2px] xl:mt-0 [&>svg]:size-6"
            >
              {icon}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col items-start gap-[var(--space-4)] md:w-full lg:w-auto xl:w-full">
            <span className="type-body-md w-full font-bold text-text-primary">
              {title}
            </span>
            {description && (
              <span className="type-body-sm w-full text-text-body-secondary">
                {description}
              </span>
            )}
          </div>
        </>
      ) : mobileRow ? (
        <div
          className={`flex w-full flex-row items-center justify-between gap-[var(--space-12)] md:flex-col md:gap-[var(--space-4)] lg:flex-row lg:items-center lg:justify-between lg:gap-[var(--space-12)] xl:flex-col xl:gap-[var(--space-4)] ${
            isCentered
              ? "md:items-center xl:items-center"
              : "md:items-start xl:items-start"
          }`}
        >
          <span
            className={`flex min-w-0 items-center gap-[var(--space-8)] md:w-full lg:w-auto xl:w-full ${
              isCentered
                ? "md:justify-center lg:justify-start xl:justify-center"
                : "md:justify-start xl:justify-start"
            }`}
          >
            <span className="type-body-regular font-bold text-text-primary md:type-body-md lg:type-body-regular xl:type-body-md">
              {title}
            </span>
            {badgeText && (
              <span
                aria-hidden="true"
                className="type-body-tiny inline-flex shrink-0 items-center justify-center rounded-full bg-surface-accent px-[var(--space-12)] py-[var(--space-2)] font-bold whitespace-nowrap text-text-primary select-none md:hidden lg:inline-flex xl:hidden"
              >
                {badgeText}
              </span>
            )}
          </span>
          {description && (
            <span className="type-body-sm shrink-0 text-text-body-secondary md:w-full lg:w-auto xl:w-full">
              {description}
            </span>
          )}
        </div>
      ) : (
        <div
          className={`flex w-full flex-col gap-[var(--space-4)] ${
            isCentered ? "items-center" : "items-start"
          }`}
        >
          <span className="type-body-md w-full font-bold text-text-primary">
            {title}
          </span>
          {description && (
            <span className="type-body-sm w-full text-text-body-secondary">
              {description}
            </span>
          )}
        </div>
      )}
    </button>
  );
}
