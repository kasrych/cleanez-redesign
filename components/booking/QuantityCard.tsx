"use client";

import type { ReactNode } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import IconButton from "@/components/ui/IconButton";

export interface QuantityCardProps {
  icon: ReactNode;
  label: string;
  value: number;
  onChange: (nextValue: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
}

export default function QuantityCard({
  icon,
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  disabled = false,
  className = "",
}: QuantityCardProps) {
  const clamp = (next: number) => {
    const lowerBounded = Math.max(min, next);
    return max !== undefined ? Math.min(max, lowerBounded) : lowerBounded;
  };

  const isDecrementDisabled = disabled || value <= min;
  const isIncrementDisabled =
    disabled || (max !== undefined && value >= max);

  const handleDecrement = () => {
    if (isDecrementDisabled) return;
    onChange(clamp(value - step));
  };

  const handleIncrement = () => {
    if (isIncrementDisabled) return;
    onChange(clamp(value + step));
  };

  return (
    <div
      className={`flex w-full flex-row items-center justify-between gap-[var(--space-12)] rounded-4 border border-border-primary bg-surface-secondary px-[var(--space-16)] py-[var(--space-12)] md:flex-col md:justify-center md:gap-[var(--booking-inner-card-gap)] md:p-[var(--booking-quantity-card-padding)] ${
        disabled ? "opacity-60" : ""
      } ${className}`}
    >
      {/* Header Row: Icon + Label */}
      <div className="flex min-w-0 items-center gap-[var(--space-8)] text-text-primary md:justify-center">
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center text-icon-primary [&>svg]:size-5"
        >
          {icon}
        </span>
        <span className="type-body-regular font-bold whitespace-nowrap text-text-primary">
          {label}
        </span>
      </div>

      {/* Stepper Row: Decrement - Value + Increment */}
      <div className="flex shrink-0 items-center justify-center gap-[var(--space-16)]">
        <IconButton
          type="button"
          variant="default"
          size="md"
          aria-label={`Decrease ${label}`}
          disabled={isDecrementDisabled}
          onClick={handleDecrement}
        >
          <Minus weight="regular" aria-hidden="true" />
        </IconButton>

        <span
          aria-live="polite"
          aria-atomic="true"
          className="type-body-regular min-w-[2ch] text-center font-bold text-text-primary tabular-nums"
        >
          {value}
        </span>

        <IconButton
          type="button"
          variant="default"
          size="md"
          aria-label={`Increase ${label}`}
          disabled={isIncrementDisabled}
          onClick={handleIncrement}
        >
          <Plus weight="regular" aria-hidden="true" />
        </IconButton>
      </div>
    </div>
  );
}
