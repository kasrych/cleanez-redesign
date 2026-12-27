"use client";

import { useMemo } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import IconButton from "@/components/ui/IconButton";
import SelectDropdown, {
  type SelectDropdownOption,
} from "@/components/ui/SelectDropdown";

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
  const minIdx = toMonthIndex(minDate);
  const maxIdx = Math.max(minIdx, toMonthIndex(maxDate));
  const maxStartIdx = Math.max(minIdx, maxIdx - (visibleMonths - 1));
  const currentIdx = Math.min(
    maxStartIdx,
    Math.max(minIdx, toMonthIndex(currentStart))
  );

  const canGoPrev = currentIdx > minIdx;
  const canGoNext = currentIdx < maxStartIdx;

  const dropdownOptions: SelectDropdownOption[] = useMemo(() => {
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
    if (!indices.includes(currentIdx)) {
      indices.push(currentIdx);
      indices.sort((a, b) => a - b);
    }
    return indices.map((idx) => ({
      value: String(idx),
      label: formatMonthRange(fromMonthIndex(idx), visibleMonths),
    }));
  }, [minIdx, maxStartIdx, visibleMonths, currentIdx]);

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

  return (
    <div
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

      <SelectDropdown
        searchable={false}
        showCaret={false}
        size="sm"
        ariaLabel={visibleMonths === 1 ? "Select month" : "Select month range"}
        options={dropdownOptions}
        value={String(currentIdx)}
        onChange={(nextVal) => onChange(fromMonthIndex(Number(nextVal)))}
        containerClassName="w-auto"
        triggerClassName="h-auto min-w-[136px] justify-center border-border-secondary bg-surface-secondary px-[var(--space-12)] py-[var(--space-4)] text-center tabular-nums"
        menuClassName="left-1/2 w-max min-w-full -translate-x-1/2"
      />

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
