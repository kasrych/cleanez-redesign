"use client";

import { useId, useState, type ChangeEvent } from "react";
import Slider from "@/components/ui/Slider";
import TextInput from "@/components/ui/TextInput";

export interface EstimatedFloorAreaProps {
  value: number;
  onChange: (nextValue: number) => void;
  min?: number;
  max?: number;
  step?: number;
  ticks?: readonly [string, string, string, string, string];
  recommendedAssignment?: string;
  className?: string;
}

const DEFAULT_TICKS: readonly [string, string, string, string, string] = [
  "20 sqm",
  "75 sqm",
  "130 sqm",
  "190 sqm",
  "250+ sqm",
];

const DEFAULT_RECOMMENDED_ASSIGNMENT =
  "2 cleaners for ~2.5 hours (all equipment included)";

export default function EstimatedFloorArea({
  value,
  onChange,
  min = 20,
  max = 250,
  step = 1,
  ticks = DEFAULT_TICKS,
  recommendedAssignment = DEFAULT_RECOMMENDED_ASSIGNMENT,
  className = "",
}: EstimatedFloorAreaProps) {
  const inputId = useId();
  const [isEditing, setIsEditing] = useState(false);
  const [draftInput, setDraftInput] = useState("");

  const clampedValue = Math.min(max, Math.max(min, value));
  const isCustomQuote = clampedValue >= max;
  const displayInputValue = isEditing ? draftInput : String(clampedValue);

  const handleInputFocus = () => {
    setDraftInput(String(clampedValue));
    setIsEditing(true);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    setDraftInput(raw);

    const parsed = Number(raw);
    if (raw.trim() !== "" && !Number.isNaN(parsed)) {
      if (parsed >= max) {
        onChange(max);
      } else if (parsed >= min) {
        onChange(Math.round(parsed));
      }
    }
  };

  const handleInputBlur = () => {
    setIsEditing(false);
    const parsed = Number(draftInput);
    if (draftInput.trim() === "" || Number.isNaN(parsed)) {
      return;
    }
    const nextClamped = Math.min(max, Math.max(min, Math.round(parsed)));
    if (nextClamped !== clampedValue) {
      onChange(nextClamped);
    }
  };

  return (
    <div className={`flex w-full flex-col gap-[var(--space-12)] ${className}`}>
      {/* Label */}
      <label
        htmlFor={inputId}
        className="type-body-sm font-medium text-text-primary"
      >
        Estimated Floor Area
      </label>

      {/* Control Row: Slider + Numeric TextInput */}
      <div className="flex w-full items-start gap-[var(--space-16)] md:gap-[var(--space-24)]">
        {/* Left: Slider + Tick Scale */}
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-4)]">
          <Slider
            value={clampedValue}
            onChange={onChange}
            min={min}
            max={max}
            step={step}
            ariaLabel="Estimated floor area in square meters"
            ariaValueText={
              isCustomQuote ? `${max}+ sqm` : `${clampedValue} sqm`
            }
          />

          {/* 5 Scale Tick Labels (2nd & 4th hidden on narrow mobile) */}
          <div
            aria-hidden="true"
            className="flex w-full items-center justify-between"
          >
            {ticks.map((tick, index) => {
              const hideOnMobile = index === 1 || index === 3;
              return (
                <span
                  key={tick}
                  className={`type-body-tiny text-text-body-secondary tabular-nums select-none ${
                    hideOnMobile ? "hidden sm:inline" : ""
                  }`}
                >
                  {tick}
                </span>
              );
            })}
          </div>
        </div>

        {/* Right: Numeric Sqm TextInput */}
        <div className="w-[96px] shrink-0 md:w-[120px]">
          <TextInput
            id={inputId}
            type="number"
            inputMode="numeric"
            size="md"
            suffix="sqm"
            min={min}
            max={max}
            value={displayInputValue}
            onFocus={handleInputFocus}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            aria-label="Estimated floor area in square meters"
            className="text-right font-medium"
          />
        </div>
      </div>

      {/* Conditional Bottom State: Recommended Assignment vs. Custom Quote Banner */}
      <div className="w-full transition-opacity duration-200 motion-reduce:transition-none">
        {isCustomQuote ? (
          <div
            role="status"
            className="flex w-full flex-col gap-[var(--space-4)] rounded-8 border border-border-brand-mint bg-surface-primary-mint p-[var(--space-16)] md:p-[var(--space-20)]"
          >
            <p className="type-body-sm font-bold text-text-primary">
              Have a space over {max} sqm? We&apos;ll put together a
              personalized quote just for you.
            </p>
            <p className="type-body-sm text-text-body-secondary">
              Continue completing the form with your preferred schedule. Our
              team will review your space&apos;s details and send your custom
              crew and rate proposal within 2 hours.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-[var(--space-2)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-[var(--space-8)] sm:gap-y-[var(--space-4)]">
            <span className="inline-flex items-center gap-[var(--space-8)]">
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full bg-icon-brand"
              />
              <span className="type-body-sm font-medium text-text-primary">
                Recommended assignment:
              </span>
            </span>
            <span className="type-body-sm pl-[18px] text-text-body-secondary sm:pl-0">
              {recommendedAssignment}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
