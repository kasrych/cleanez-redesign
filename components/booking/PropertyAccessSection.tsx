"use client";

import { useId, type ReactNode } from "react";
import { FileText, House, Key } from "@phosphor-icons/react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import SelectionCard from "@/components/booking/SelectionCard";
import TextArea from "@/components/ui/TextArea";

export type PropertyAccessMethod =
  | "meet-up"
  | "lobby-guardhouse"
  | "work-permit";

export interface PropertyAccessState {
  accessMethod: PropertyAccessMethod | null;
  specialInstructions: string;
}

export const INITIAL_PROPERTY_ACCESS: PropertyAccessState = {
  accessMethod: null,
  specialInstructions: "",
};

export interface PropertyAccessOption {
  id: PropertyAccessMethod;
  title: string;
  description: string;
  icon: ReactNode;
}

export const PROPERTY_ACCESS_OPTIONS: readonly PropertyAccessOption[] = [
  {
    id: "meet-up",
    title: "Meet up",
    description: "You or a representative will meet the crew.",
    icon: <House weight="regular" />,
  },
  {
    id: "lobby-guardhouse",
    title: "Lobby or guardhouse",
    description: "Crew will sign in or pick up keys at reception.",
    icon: <Key weight="regular" />,
  },
  {
    id: "work-permit",
    title: "Needs work permit",
    description: "We will email crew IDs for admin.",
    icon: <FileText weight="regular" />,
  },
];

export function validatePropertyAccess(
  state: PropertyAccessState
): string | undefined {
  return state.accessMethod
    ? undefined
    : "Please select how our crew will access the property.";
}

export function isPropertyAccessValid(state: PropertyAccessState): boolean {
  return Boolean(state.accessMethod);
}

export interface PropertyAccessSectionProps {
  value: PropertyAccessState;
  onChange: (next: PropertyAccessState) => void;
  showError?: boolean;
  className?: string;
}

export default function PropertyAccessSection({
  value,
  onChange,
  showError = false,
  className = "",
}: PropertyAccessSectionProps) {
  const headingId = useId();
  const errorMessage = showError ? validatePropertyAccess(value) : undefined;

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-16)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="03"
        title="How will our crew access the property?"
        helperText="Helps our dispatch team prepare IDs, gate passes, or parking requirements ahead of time."
      />

      <div
        id="field-accessMethod"
        className="flex w-full scroll-mt-28 flex-col gap-[var(--space-8)]"
      >
        <div
          role="radiogroup"
          aria-labelledby={headingId}
          className="grid w-full grid-cols-1 gap-[var(--space-8)] md:grid-cols-3 md:gap-[var(--space-12)] lg:grid-cols-1 lg:gap-[var(--space-8)] xl:grid-cols-3 xl:gap-[var(--space-12)]"
        >
          {PROPERTY_ACCESS_OPTIONS.map((option) => (
            <SelectionCard
              key={option.id}
              title={option.title}
              description={option.description}
              icon={option.icon}
              hideRadio
              iconRowOnCompact
              selected={value.accessMethod === option.id}
              onSelect={() =>
                onChange({
                  ...value,
                  accessMethod: option.id,
                })
              }
            />
          ))}
        </div>

        {errorMessage && (
          <p role="alert" className="type-body-sm text-text-error">
            {errorMessage}
          </p>
        )}
      </div>

      <TextArea
        label="Entry, Parking, or Special Instructions"
        optional
        rows={3}
        placeholder="e.g., Register cleaners at Tower B concierge, visitor parking at Basement 1, or areas needing extra care…"
        value={value.specialInstructions}
        onChange={(event) =>
          onChange({
            ...value,
            specialInstructions: event.target.value,
          })
        }
      />
    </section>
  );
}
