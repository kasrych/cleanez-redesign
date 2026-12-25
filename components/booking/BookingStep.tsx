"use client";

import { Check } from "@phosphor-icons/react";

export type BookingStepStatus = "active" | "upcoming" | "completed";

export interface BookingStepProps {
  stepNumber: string | number;
  label: string;
  status: BookingStepStatus;
  hideLabelOnMobile?: boolean;
  onClick?: () => void;
  className?: string;
}

const INDICATOR_CLASSES: Record<BookingStepStatus, string> = {
  active: "bg-surface-brand text-text-subtle-accent-on-primary",
  upcoming: "bg-transparent text-text-body-secondary",
  completed: "bg-surface-accent text-icon-primary",
};

const LABEL_CLASSES: Record<BookingStepStatus, string> = {
  active: "font-bold text-text-primary",
  upcoming: "font-normal text-text-body-secondary",
  completed: "font-normal text-text-primary",
};

export default function BookingStep({
  stepNumber,
  label,
  status,
  hideLabelOnMobile = false,
  onClick,
  className = "",
}: BookingStepProps) {
  const formattedNumber = String(stepNumber).padStart(2, "0");

  const content = (
    <>
      <span
        className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${INDICATOR_CLASSES[status]}`}
      >
        {status === "completed" ? (
          <Check size={16} weight="bold" aria-hidden="true" />
        ) : (
          <span className="type-body-sm font-bold tabular-nums">
            {formattedNumber}
          </span>
        )}
      </span>

      <span
        className={`type-body-regular whitespace-nowrap transition-colors duration-200 ${
          hideLabelOnMobile ? "sr-only lg:not-sr-only" : ""
        } ${LABEL_CLASSES[status]}`}
      >
        {label}
      </span>
    </>
  );

  const baseClasses = `inline-flex items-center select-none ${
    hideLabelOnMobile ? "gap-0 lg:gap-[var(--space-12)]" : "gap-[var(--space-12)]"
  } ${className}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-current={status === "active" ? "step" : undefined}
        className={`${baseClasses} cursor-pointer rounded-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${
          hideLabelOnMobile ? "pr-0 lg:pr-[var(--space-4)]" : "pr-[var(--space-4)]"
        }`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      aria-current={status === "active" ? "step" : undefined}
      className={baseClasses}
    >
      {content}
    </div>
  );
}
