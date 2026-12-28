"use client";

import { useId } from "react";
import { Clock } from "@phosphor-icons/react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import TimeSlotCard from "@/components/booking/TimeSlotCard";

export interface TimeSlotDefinition {
  time: string;
  startMinutes: number;
}

export const STANDARD_TIME_SLOTS: readonly TimeSlotDefinition[] = [
  { time: "8:00 AM", startMinutes: 8 * 60 },
  { time: "9:00 AM", startMinutes: 9 * 60 },
  { time: "10:00 AM", startMinutes: 10 * 60 },
  { time: "11:30 AM", startMinutes: 11 * 60 + 30 },
  { time: "1:00 PM", startMinutes: 13 * 60 },
  { time: "2:00 PM", startMinutes: 14 * 60 },
];

export function parseAssignmentEstimate(recommendedAssignment: string): {
  cleaners: number;
  durationHours: number;
} {
  const match = recommendedAssignment.match(
    /(\d+)\s+cleaners?\s+for\s+~([\d.]+)\s+hours?/i
  );
  if (!match) {
    return { cleaners: 2, durationHours: 2.5 };
  }
  return {
    cleaners: Number(match[1]) || 2,
    durationHours: Number(match[2]) || 2.5,
  };
}

function formatClockTime(totalMinutes: number): string {
  const normalized = ((Math.round(totalMinutes) % (24 * 60)) + 24 * 60) % (24 * 60);
  const hours24 = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const paddedMinutes = String(minutes).padStart(2, "0");
  return `${hours12}:${paddedMinutes} ${period}`;
}

/**
 * Deterministic date-aware slot booking helper.
 * Marks 1 (occasionally 2) slots as Fully Booked per date so switching dates
 * updates availability realistically while always leaving 4–5 slots open.
 */
export function isTimeSlotBooked(date: Date, slotIndex: number): boolean {
  const seed =
    date.getFullYear() * 31 + (date.getMonth() + 1) * 17 + date.getDate() * 13;
  const primaryBooked = seed % STANDARD_TIME_SLOTS.length;
  if (slotIndex === primaryBooked) return true;
  if (seed % 3 === 0) {
    const secondaryBooked = (primaryBooked + 3) % STANDARD_TIME_SLOTS.length;
    if (slotIndex === secondaryBooked) return true;
  }
  return false;
}

export interface TimeSlotSectionProps {
  selectedDate: Date;
  selectedTimeSlot: string | null;
  onSelectTimeSlot: (slot: string) => void;
  recommendedAssignment: string;
  showError?: boolean;
  className?: string;
}

export default function TimeSlotSection({
  selectedDate,
  selectedTimeSlot,
  onSelectTimeSlot,
  recommendedAssignment,
  showError = false,
  className = "",
}: TimeSlotSectionProps) {
  const headingId = useId();
  const { cleaners, durationHours } = parseAssignmentEstimate(
    recommendedAssignment
  );
  const formattedHours = Number.isInteger(durationHours)
    ? String(durationHours)
    : durationHours.toFixed(1);
  const durationMinutes = Math.round(durationHours * 60);

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-16)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      {/* Header Row: Heading + Dynamic Duration Pill */}
      <div className="flex w-full flex-col items-start gap-[var(--space-12)] md:flex-row md:items-center md:justify-between">
        <BookingSectionHeading
          id={headingId}
          number="02"
          title="Select a Time Slot"
        />

        <div className="inline-flex shrink-0 items-center gap-[var(--space-8)] rounded-full bg-surface-primary-mint px-[var(--space-12)] py-[var(--space-8)]">
          <Clock
            size={14}
            weight="regular"
            aria-hidden="true"
            className="shrink-0 text-icon-primary"
          />
          <span className="type-body-sm whitespace-nowrap text-text-primary tabular-nums">
            ~{formattedHours} hrs est. ({cleaners}{" "}
            {cleaners === 1 ? "Cleaner" : "Cleaners"})
          </span>
        </div>
      </div>

      {/* Time Slot Grid */}
      <div
        role="group"
        aria-labelledby={headingId}
        className="grid w-full grid-cols-1 gap-[var(--space-8)] md:grid-cols-3 md:gap-[var(--space-12)] lg:grid-cols-2 lg:gap-[var(--space-8)] xl:grid-cols-3 xl:gap-[var(--space-12)]"
      >
        {STANDARD_TIME_SLOTS.map((slot, index) => {
          const isBooked = isTimeSlotBooked(selectedDate, index);
          const finishTime = formatClockTime(
            slot.startMinutes + durationMinutes
          );

          return (
            <TimeSlotCard
              key={slot.time}
              time={slot.time}
              sublabel={isBooked ? "Fully Booked" : `Finishes by ${finishTime}`}
              disabled={isBooked}
              selected={!isBooked && selectedTimeSlot === slot.time}
              onSelect={() => onSelectTimeSlot(slot.time)}
            />
          );
        })}
      </div>

      {showError && selectedTimeSlot === null && (
        <p role="alert" className="type-body-sm text-text-error">
          Please select an arrival time slot.
        </p>
      )}
    </section>
  );
}
