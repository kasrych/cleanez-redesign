"use client";

import { useId, useMemo } from "react";
import CalendarDayCell, {
  type CalendarDayState,
} from "@/components/booking/CalendarDayCell";

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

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

const FULL_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export interface CalendarMonthProps {
  year: number;
  /** 0-indexed month (0 = January, 11 = December) */
  month: number;
  selectedDate?: Date | null;
  today?: Date;
  isDateAvailable?: (date: Date) => boolean;
  onSelectDate: (date: Date) => void;
  className?: string;
}

interface DaySlot {
  key: string;
  day?: number;
  date?: Date;
  state: CalendarDayState;
  isToday: boolean;
  isSelectable: boolean;
  ariaLabel?: string;
}

export default function CalendarMonth({
  year,
  month,
  selectedDate = null,
  today,
  isDateAvailable,
  onSelectDate,
  className = "",
}: CalendarMonthProps) {
  const headingId = useId();
  const normalizedToday = useMemo(
    () => startOfDay(today ?? new Date()),
    [today]
  );
  const normalizedSelected = useMemo(
    () => (selectedDate ? startOfDay(selectedDate) : null),
    [selectedDate]
  );

  const weeks = useMemo(() => {
    const firstOfMonth = new Date(year, month, 1);
    const leadingBlanks = firstOfMonth.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = 42; // 6 consistent rows so side-by-side months never jump in height

    const slots: DaySlot[] = [];

    for (let i = 0; i < leadingBlanks; i++) {
      slots.push({
        key: `pad-start-${year}-${month}-${i}`,
        state: "outside",
        isToday: false,
        isSelectable: false,
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isTodayCell = isSameCalendarDay(date, normalizedToday);
      const isSelectedCell =
        normalizedSelected !== null &&
        isSameCalendarDay(date, normalizedSelected);
      const isPast = date.getTime() < normalizedToday.getTime();
      const passesPredicate = isDateAvailable ? isDateAvailable(date) : true;
      const isSelectable = !isPast && passesPredicate;

      let state: CalendarDayState;
      if (isSelectedCell) {
        state = "active";
      } else if (isTodayCell) {
        state = "today";
      } else if (isSelectable) {
        state = "available";
      } else {
        state = "disabled";
      }

      slots.push({
        key: `${year}-${month}-${day}`,
        day,
        date,
        state,
        isToday: isTodayCell,
        isSelectable,
        ariaLabel: FULL_DATE_FORMATTER.format(date),
      });
    }

    const trailingBlanks = totalCells - slots.length;
    for (let i = 0; i < trailingBlanks; i++) {
      slots.push({
        key: `pad-end-${year}-${month}-${i}`,
        state: "outside",
        isToday: false,
        isSelectable: false,
      });
    }

    const groupedWeeks: DaySlot[][] = [];
    for (let i = 0; i < slots.length; i += 7) {
      groupedWeeks.push(slots.slice(i, i + 7));
    }
    return groupedWeeks;
  }, [year, month, normalizedToday, normalizedSelected, isDateAvailable]);

  const monthTitle = `${LONG_MONTHS[month]} ${year}`;

  return (
    <div
      className={`flex w-full min-w-[280px] flex-col gap-[var(--space-12)] ${className}`}
    >
      <h4
        id={headingId}
        className="type-body-sm w-full font-bold text-text-primary"
      >
        {monthTitle}
      </h4>

      <div
        role="grid"
        aria-labelledby={headingId}
        className="flex w-full flex-col gap-[var(--space-8)]"
      >
        {/* Weekday Header Row */}
        <div
          role="row"
          className="grid w-full grid-cols-7 place-items-center gap-x-[var(--space-4)]"
        >
          {WEEKDAY_LABELS.map((label) => (
            <span
              key={label}
              role="columnheader"
              className="type-body-sm inline-flex w-10 items-center justify-center text-text-body-secondary select-none"
            >
              {label}
            </span>
          ))}
        </div>

        {/* Days Grid (6 rows of 7 columns) */}
        <div className="flex w-full flex-col gap-[var(--space-4)]">
          {weeks.map((week, weekIdx) => (
            <div
              key={`${year}-${month}-week-${weekIdx}`}
              role="row"
              className="grid w-full grid-cols-7 place-items-center gap-x-[var(--space-4)]"
            >
              {week.map((slot) => (
                <div
                  key={slot.key}
                  role={slot.state === "outside" ? "presentation" : "gridcell"}
                  className="flex items-center justify-center"
                >
                  <CalendarDayCell
                    day={slot.day}
                    state={slot.state}
                    isToday={slot.isToday}
                    ariaLabel={slot.ariaLabel}
                    onSelect={
                      slot.date && slot.isSelectable
                        ? () => onSelectDate(slot.date as Date)
                        : undefined
                    }
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
