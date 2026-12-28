"use client";

import { useCallback, useEffect, useId, useMemo, useState } from "react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import CalendarMonth from "@/components/booking/CalendarMonth";
import MonthBrowser from "@/components/booking/MonthBrowser";

function normalizeLocalMidnight(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/**
 * Deterministic mock availability for future dates within the 6-month booking window.
 * Keeps ~75–80% of future dates open while simulating realistic booked days without
 * hardcoding any specific calendar month or year.
 */
function hasOpenCrewSlot(date: Date): boolean {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const hash = (y * 31 + m * 17 + d * 13) % 10;
  return hash !== 0 && hash !== 4;
}

export interface DateSelectionSectionProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  showError?: boolean;
  className?: string;
}

export default function DateSelectionSection({
  selectedDate,
  onSelectDate,
  showError = false,
  className = "",
}: DateSelectionSectionProps) {
  const headingId = useId();
  const [today, setToday] = useState<Date | null>(null);
  const [viewStart, setViewStart] = useState<Date | null>(null);
  const [isTwoMonthView, setIsTwoMonthView] = useState(true);

  useEffect(() => {
    const syncClientDate = () => {
      const normalized = normalizeLocalMidnight(new Date());
      setToday(normalized);
      setViewStart(
        (prev) => prev ?? new Date(normalized.getFullYear(), normalized.getMonth(), 1)
      );
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const syncViewport = () => setIsTwoMonthView(mediaQuery.matches);

    const frameId = window.requestAnimationFrame(() => {
      syncClientDate();
      syncViewport();
    });

    mediaQuery.addEventListener("change", syncViewport);
    return () => {
      window.cancelAnimationFrame(frameId);
      mediaQuery.removeEventListener("change", syncViewport);
    };
  }, []);

  const minDate = useMemo(
    () => (today ? new Date(today.getFullYear(), today.getMonth(), 1) : null),
    [today]
  );

  const maxDate = useMemo(
    () =>
      today ? new Date(today.getFullYear(), today.getMonth() + 5, 1) : null,
    [today]
  );

  const maxBookableDate = useMemo(
    () =>
      maxDate
        ? new Date(maxDate.getFullYear(), maxDate.getMonth() + 1, 0)
        : null,
    [maxDate]
  );

  const activeStart = viewStart ?? minDate;

  const secondMonthDate = useMemo(
    () =>
      activeStart
        ? new Date(activeStart.getFullYear(), activeStart.getMonth() + 1, 1)
        : null,
    [activeStart]
  );

  const isDateAvailable = useCallback(
    (date: Date) => {
      if (!today || !maxBookableDate) return false;
      const time = date.getTime();
      // Minimum 24-hour advance notice: strictly after today, up to end of 6-month window
      if (time <= today.getTime()) return false;
      if (time > maxBookableDate.getTime()) return false;
      return hasOpenCrewSlot(date);
    },
    [today, maxBookableDate]
  );

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-20)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      {/* Header Row: Heading + MonthBrowser */}
      <div className="flex w-full flex-col gap-[var(--space-12)] md:flex-row md:items-center md:justify-between">
        <BookingSectionHeading
          id={headingId}
          number="01"
          title="Choose preferred date"
        />

        {activeStart && minDate && maxDate && (
          <MonthBrowser
            currentStart={activeStart}
            minDate={minDate}
            maxDate={maxDate}
            visibleMonths={isTwoMonthView ? 2 : 1}
            onChange={setViewStart}
          />
        )}
      </div>

      {/* Calendar Grid: 1 month on mobile, 2 months side-by-side on md/xl, 2 stacked on lg */}
      {today && activeStart && secondMonthDate ? (
        <div className="grid w-full grid-cols-1 gap-[var(--space-24)] md:grid-cols-2 md:gap-[var(--space-32)] lg:grid-cols-1 lg:gap-[var(--space-24)] xl:grid-cols-2 xl:gap-[var(--space-32)]">
          <CalendarMonth
            year={activeStart.getFullYear()}
            month={activeStart.getMonth()}
            selectedDate={selectedDate}
            today={today}
            isDateAvailable={isDateAvailable}
            onSelectDate={onSelectDate}
          />

          <div className="hidden md:block">
            <CalendarMonth
              year={secondMonthDate.getFullYear()}
              month={secondMonthDate.getMonth()}
              selectedDate={selectedDate}
              today={today}
              isDateAvailable={isDateAvailable}
              onSelectDate={onSelectDate}
            />
          </div>
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="h-[316px] w-full rounded-4 bg-surface-primary"
        />
      )}

      {showError && selectedDate === null && (
        <p role="alert" className="type-body-sm text-text-error">
          Please select your preferred date.
        </p>
      )}
    </section>
  );
}
