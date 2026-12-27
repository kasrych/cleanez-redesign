"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Button from "@/components/ui/Button";

export interface BookingStepActionsProps {
  showBack?: boolean;
  continueLabel: string;
  onBack?: () => void;
  onContinue: () => void;
  continueDisabled?: boolean;
  className?: string;
}

export default function BookingStepActions({
  showBack = false,
  continueLabel,
  onBack,
  onContinue,
  continueDisabled = false,
  className = "",
}: BookingStepActionsProps) {
  return (
    <div
      className={`flex w-full flex-row items-center gap-[var(--space-12)] px-[var(--space-20)] lg:px-0 ${className}`}
    >
      {showBack && (
        <Button
          type="button"
          variant="tertiary"
          size="lg"
          onClick={onBack}
          aria-label="Go back"
          className="w-12 shrink-0 rounded-12 px-0"
        >
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
        </Button>
      )}

      <Button
        type="button"
        variant="primary"
        size="lg"
        fullWidth={!showBack}
        disabled={continueDisabled}
        onClick={onContinue}
        rightIcon={<ArrowRight size={18} weight="bold" />}
        className={showBack ? "flex-1 rounded-12" : "rounded-12"}
      >
        {continueLabel}
      </Button>
    </div>
  );
}
