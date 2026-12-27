"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CaretLeft, CaretRight, Check } from "@phosphor-icons/react";
import IconButton from "@/components/ui/IconButton";

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const LONG_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function toMonthIndex(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth();
}

function fromMonthIndex(index: number): Date {
  const year = Math.floor(index / 12);
  const month = index % 12;
  return new Date(year, month, 1);
}

export function formatMonthRange(
  startDate: Date,
  visibleMonths: 1 | 2 = 2
): string {
  const startYear = startDate.getFullYear();
  const startMonth = startDate.getMonth();

  if (visibleMonths === 1) {
    return `${LONG_MONTHS[startMonth]} ${startYear}`;
  }

  const endDate = new Date(startYear, startMonth + 1, 1);
  const endYear = endDate.getFullYear();
  const endMonth = endDate.getMonth();

  if (startYear === endYear) {
    return `${SHORT_MONTHS[startMonth]} – ${SHORT_MONTHS[endMonth]} ${startYear}`;
  }

  return `${SHORT_MONTHS[startMonth]} ${startYear} – ${SHORT_MONTHS[endMonth]} ${endYear}`;
}

export interface MonthBrowserProps {
  currentStart: Date;
  minDate: Date;
  maxDate: Date;
  visibleMonths?: 1 | 2;
  onChange: (nextStart: Date) => void;
  className?: string;
}

export default function MonthBrowser({
  currentStart,
  minDate,
  maxDate,
  visibleMonths = 2,
  onChange,
  className = "",
}: MonthBrowserProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const minIdx = toMonthIndex(minDate);
  const maxIdx = Math.max(minIdx, toMonthIndex(maxDate));
  const maxStartIdx = Math.max(minIdx, maxIdx - (visibleMonths - 1));
  const currentIdx = Math.min(
    maxStartIdx,
    Math.max(minIdx, toMonthIndex(currentStart))
  );

  const canGoPrev = currentIdx > minIdx;
  const canGoNext = currentIdx < maxStartIdx;

  const windowOptions = useMemo(() => {
    const indices: number[] = [];
    for (let idx = minIdx; idx <= maxStartIdx; idx += visibleMonths) {
      indices.push(idx);
    }
    if (
      indices.length === 0 ||
      indices[indices.length - 1] !== maxStartIdx
    ) {
      indices.push(maxStartIdx);
    }
    return indices.map((idx) => {
      const date = fromMonthIndex(idx);
      return {
        index: idx,
        date,
        label: formatMonthRange(date, visibleMonths),
      };
    });
  }, [minIdx, maxStartIdx, visibleMonths]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handlePrev = () => {
    if (!canGoPrev) return;
    const nextIdx = Math.max(minIdx, currentIdx - visibleMonths);
    onChange(fromMonthIndex(nextIdx));
  };

  const handleNext = () => {
    if (!canGoNext) return;
    const nextIdx = Math.min(maxStartIdx, currentIdx + visibleMonths);
    onChange(fromMonthIndex(nextIdx));
  };

  const handleSelectOption = (date: Date) => {
    onChange(date);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const currentLabel = formatMonthRange(
    fromMonthIndex(currentIdx),
    visibleMonths
  );

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center gap-[var(--space-8)] ${className}`}
    >
      <IconButton
        variant="on-primary"
        size="sm"
        aria-label={visibleMonths === 1 ? "Previous month" : "Previous months"}
        disabled={!canGoPrev}
        onClick={handlePrev}
        icon={<CaretLeft weight="regular" />}
      />

      <div className="relative">
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`type-body-sm inline-flex min-w-[136px] cursor-pointer items-center justify-center rounded-4 border bg-surface-secondary px-[var(--space-12)] py-[var(--space-4)] whitespace-nowrap text-text-primary tabular-nums transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${
            isOpen
              ? "border-border-brand-navy"
              : "border-border-secondary hover:border-border-brand-navy/60"
          }`}
        >
          {currentLabel}
        </button>

        {isOpen && (
          <ul
            id={listboxId}
            role="listbox"
            aria-label={
              visibleMonths === 1
                ? "Select month"
                : "Select month range"
            }
            className="absolute top-full left-1/2 z-20 mt-[var(--space-4)] max-h-60 min-w-full -translate-x-1/2 overflow-y-auto rounded-4 border border-border-secondary bg-surface-secondary py-[var(--space-4)] shadow-md"
          >
            {windowOptions.map((option) => {
              const isSelected = option.index === currentIdx;
              return (
                <li
                  key={option.index}
                  role="option"
                  aria-selected={isSelected}
                  className="px-[var(--space-4)]"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectOption(option.date)}
                    className={`type-body-sm flex w-full cursor-pointer items-center justify-between gap-[var(--space-8)] rounded-4 px-[var(--space-8)] py-[var(--space-6)] text-left whitespace-nowrap tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-brand-navy ${
                      isSelected
                        ? "bg-surface-primary-mint font-bold text-text-primary"
                        : "text-text-primary hover:bg-surface-primary-hover"
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <Check
                        size={14}
                        weight="bold"
                        aria-hidden="true"
                        className="shrink-0 text-icon-primary"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <IconButton
        variant="on-primary"
        size="sm"
        aria-label={visibleMonths === 1 ? "Next month" : "Next months"}
        disabled={!canGoNext}
        onClick={handleNext}
        icon={<CaretRight weight="regular" />}
      />
    </div>
  );
}
