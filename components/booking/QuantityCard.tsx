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
      className={`flex w-full flex-col items-center justify-center gap-[var(--booking-inner-card-gap)] rounded-12 border border-border-secondary bg-surface-secondary p-[var(--booking-quantity-card-padding)] ${
        disabled ? "opacity-60" : ""
      } ${className}`}
    >
      {/* Header Row: Icon + Label */}
      <div className="flex items-center justify-center gap-[var(--space-8)] text-text-primary">
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center text-icon-primary [&>svg]:size-[var(--booking-icon-size)]"
        >
          {icon}
        </span>
        <span className="type-body-sm font-bold whitespace-nowrap text-text-primary">
          {label}
        </span>
      </div>

      {/* Stepper Row: Decrement - Value + Increment */}
      <div className="flex items-center justify-center gap-[var(--space-16)]">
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
