"use client";

import BookingStep, {
  type BookingStepStatus,
} from "@/components/booking/BookingStep";

export type BookingStepNumber = 1 | 2 | 3 | 4;

export interface BookingProgressProps {
  currentStep: BookingStepNumber;
  onStepClick?: (step: BookingStepNumber) => void;
  className?: string;
}

const BOOKING_STEPS: readonly {
  number: BookingStepNumber;
  label: string;
}[] = [
  { number: 1, label: "Customize Clean" },
  { number: 2, label: "Schedule Appointment" },
  { number: 3, label: "Contact & Address" },
  { number: 4, label: "Summary & Deposit" },
];

export default function BookingProgress({
  currentStep,
  onStepClick,
  className = "",
}: BookingProgressProps) {
  return (
    <nav aria-label="Booking progress" className={`w-full ${className}`}>
      <ol className="mx-auto flex w-full max-w-[340px] items-center lg:max-w-none">
        {BOOKING_STEPS.map((step, index) => {
          const isLast = index === BOOKING_STEPS.length - 1;
          const status: BookingStepStatus =
            step.number < currentStep
              ? "completed"
              : step.number === currentStep
                ? "active"
                : "upcoming";
          const isConnectorCompleted = currentStep > step.number;

          return (
            <li
              key={step.number}
              className={
                isLast
                  ? "flex shrink-0 items-center"
                  : "flex flex-1 items-center gap-[var(--space-8)] lg:gap-[var(--space-16)]"
              }
            >
              <BookingStep
                stepNumber={step.number}
                label={step.label}
                status={status}
                hideLabelOnMobile
                onClick={
                  onStepClick && status === "completed"
                    ? () => onStepClick(step.number)
                    : undefined
                }
              />

              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`mr-[var(--space-8)] h-px flex-1 transition-colors duration-200 lg:mr-[var(--space-16)] ${
                    isConnectorCompleted
                      ? "bg-border-brand-navy"
                      : "bg-border-secondary/60"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
