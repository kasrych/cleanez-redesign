"use client";

export interface TimeSlotCardProps {
  time: string;
  sublabel?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  className?: string;
}

export default function TimeSlotCard({
  time,
  sublabel,
  selected = false,
  disabled = false,
  onSelect,
  className = "",
}: TimeSlotCardProps) {
  const stateClasses = disabled
    ? "cursor-not-allowed border-transparent bg-surface-disabled"
    : selected
      ? "cursor-pointer border-border-brand-navy bg-surface-primary-mint ring-1 ring-inset ring-border-brand-navy"
      : "cursor-pointer border-border-primary bg-surface-secondary lg:hover:border-border-brand-navy/60";

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={disabled ? undefined : selected}
      onClick={() => {
        if (!disabled) onSelect?.();
      }}
      className={`flex min-h-[48px] w-full flex-row items-center justify-between gap-[var(--space-12)] rounded-4 border px-[var(--space-16)] py-[var(--space-12)] text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy md:flex-col md:items-center md:justify-center md:gap-0 md:px-[var(--space-16)] md:py-[var(--space-8)] md:text-center ${stateClasses} ${className}`}
    >
      <span
        className={`type-body-sm font-bold whitespace-nowrap tabular-nums md:w-full ${
          disabled ? "text-text-disabled" : "text-text-primary"
        }`}
      >
        {time}
      </span>
      {sublabel && (
        <span
          className={`type-body-sm whitespace-nowrap md:w-full ${
            disabled ? "text-text-disabled" : "text-text-body-secondary"
          }`}
        >
          {sublabel}
        </span>
      )}
    </button>
  );
}
