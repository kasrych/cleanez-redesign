"use client";

import { useRef, type KeyboardEvent } from "react";

export interface TabOption<T extends string = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

export interface TabsProps<T extends string = string> {
  options: readonly TabOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
}

export default function Tabs<T extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
  ariaLabelledBy,
  className = "",
}: TabsProps<T>) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (options.length === 0) return null;

  const foundIndex =
    value === null ? -1 : options.findIndex((option) => option.value === value);
  const hasSelection = foundIndex >= 0;
  const firstEnabledIndex = options.findIndex((option) => !option.disabled);

  const focusAndSelect = (index: number) => {
    const target = options[index];
    if (!target || target.disabled) return;
    onChange(target.value);
    buttonRefs.current[index]?.focus();
  };

  const findNextEnabledIndex = (startIndex: number, direction: 1 | -1) => {
    const count = options.length;
    for (let step = 1; step <= count; step += 1) {
      const candidate = (startIndex + direction * step + count) % count;
      if (!options[candidate]?.disabled) {
        return candidate;
      }
    }
    return startIndex;
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusAndSelect(findNextEnabledIndex(index, 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusAndSelect(findNextEnabledIndex(index, -1));
    } else if (event.key === "Home") {
      event.preventDefault();
      const firstEnabled = options.findIndex((option) => !option.disabled);
      if (firstEnabled >= 0) focusAndSelect(firstEnabled);
    } else if (event.key === "End") {
      event.preventDefault();
      for (let i = options.length - 1; i >= 0; i -= 1) {
        if (!options[i]?.disabled) {
          focusAndSelect(i);
          break;
        }
      }
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`w-full rounded-4 bg-surface-primary-hover p-[var(--space-4)] ${className}`}
    >
      <div
        className="relative grid w-full"
        style={{
          gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`,
        }}
      >
        {/* Sliding Active Pill (rendered only when a tab is selected) */}
        {hasSelection && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-0 rounded-4 bg-surface-brand transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              width: `${100 / options.length}%`,
              transform: `translateX(${foundIndex * 100}%)`,
            }}
          />
        )}

        {options.map((option, index) => {
          const isActive = hasSelection && index === foundIndex;
          const isDisabled = Boolean(option.disabled);
          const isFocusable = hasSelection
            ? isActive
            : index === firstEnabledIndex;

          return (
            <button
              key={option.value}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={isDisabled}
              tabIndex={isFocusable ? 0 : -1}
              onClick={() => {
                if (!isDisabled && !isActive) {
                  onChange(option.value);
                }
              }}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`type-body-regular relative z-10 flex min-h-[44px] w-full items-center justify-center rounded-4 px-[var(--space-12)] py-[var(--space-8)] text-center select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${
                isDisabled
                  ? "cursor-not-allowed text-text-disabled"
                  : isActive
                    ? "cursor-pointer font-bold text-text-on-primary"
                    : "cursor-pointer font-normal text-text-primary lg:hover:bg-surface-secondary/70 lg:hover:text-text-accent"
              }`}
            >
              <span className="truncate">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
