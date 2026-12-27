"use client";

import type { ReactNode } from "react";
import { Check } from "@phosphor-icons/react";

export interface BookingAccordionItemProps {
  icon?: ReactNode;
  label: string;
  price?: string;
  selected: boolean;
  onToggle: () => void;
  disabled?: boolean;
  className?: string;
}

export default function BookingAccordionItem({
  icon,
  label,
  price,
  selected,
  onToggle,
  disabled = false,
  className = "",
}: BookingAccordionItemProps) {
  const containerStateClasses = disabled
    ? "cursor-not-allowed border-border-disabled bg-surface-disabled opacity-60"
    : selected
      ? "cursor-pointer border-border-brand-navy bg-surface-secondary ring-1 ring-inset ring-border-brand-navy"
      : "cursor-pointer border-border-primary bg-surface-secondary lg:hover:border-border-brand-navy/60";

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      disabled={disabled}
      onClick={() => {
        if (!disabled) onToggle();
      }}
      className={`flex w-full items-center justify-between gap-[var(--space-12)] rounded-4 border px-[var(--space-16)] py-[var(--space-12)] text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy md:px-[var(--space-20)] md:py-[var(--space-16)] ${containerStateClasses} ${className}`}
    >
      {/* Left: Optional Leading Icon + Label */}
      <span className="flex min-w-0 flex-1 items-center gap-[var(--space-12)]">
        {icon && (
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center justify-center text-icon-primary [&>svg]:size-5"
          >
            {icon}
          </span>
        )}
        <span
          className={`type-body-regular min-w-0 flex-1 text-text-primary transition-colors duration-200 ${
            selected ? "font-bold" : "font-normal"
          }`}
        >
          {label}
        </span>
      </span>

      {/* Right: Optional Price + Checkbox Indicator */}
      <span className="flex shrink-0 items-center gap-[var(--space-12)] md:gap-[var(--space-16)]">
        {price && (
          <span
            className={`type-body-sm font-heading whitespace-nowrap tabular-nums transition-colors duration-200 ${
              selected
                ? "font-bold text-text-primary"
                : "font-medium text-text-body-secondary"
            }`}
          >
            {price}
          </span>
        )}

        <span
          aria-hidden="true"
          className={`inline-flex size-5 shrink-0 items-center justify-center rounded-4 border transition-colors duration-200 md:size-6 ${
            selected
              ? "border-border-brand-navy bg-surface-brand text-icon-on-primary"
              : "border-border-secondary bg-surface-secondary"
          }`}
        >
          {selected && <Check size={14} weight="bold" />}
        </span>
      </span>
    </button>
  );
}
