"use client";

export type CalendarDayState =
  | "disabled"
  | "today"
  | "active"
  | "available"
  | "outside";

export interface CalendarDayCellProps {
  day?: number;
  state: CalendarDayState;
  isToday?: boolean;
  ariaLabel?: string;
  onSelect?: () => void;
  className?: string;
}

const BASE_CELL_CLASSES =
  "inline-flex size-10 items-center justify-center rounded-4 select-none tabular-nums";

const INTERACTIVE_BASE_CLASSES =
  "type-body-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy";

export default function CalendarDayCell({
  day,
  state,
  isToday = false,
  ariaLabel,
  onSelect,
  className = "",
}: CalendarDayCellProps) {
  if (state === "outside") {
    return (
      <div
        aria-hidden="true"
        className={`${BASE_CELL_CLASSES} ${className}`}
      />
    );
  }

  if (state === "disabled") {
    return (
      <button
        type="button"
        disabled
        aria-label={ariaLabel}
        className={`${BASE_CELL_CLASSES} type-body-sm cursor-not-allowed bg-transparent font-normal text-text-disabled ${className}`}
      >
        {day}
      </button>
    );
  }

  const stateClasses =
    state === "active"
      ? "cursor-pointer bg-surface-brand font-bold text-text-subtle-accent-on-primary hover:bg-button-primary-hover"
      : state === "today"
        ? "cursor-pointer border border-border-brand-navy bg-surface-secondary font-normal text-text-primary hover:bg-surface-primary-hover"
        : "cursor-pointer bg-surface-primary-mint font-bold text-text-primary hover:bg-surface-accent";

  const showTodayAria = state === "today" || isToday;

  return (
    <button
      type="button"
      aria-pressed={state === "active"}
      aria-current={showTodayAria ? "date" : undefined}
      aria-label={ariaLabel}
      onClick={onSelect}
      className={`${BASE_CELL_CLASSES} ${INTERACTIVE_BASE_CLASSES} ${stateClasses} ${className}`}
    >
      {day}
    </button>
  );
}
