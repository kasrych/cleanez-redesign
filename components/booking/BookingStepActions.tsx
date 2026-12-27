"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Button from "@/components/ui/Button";

export interface BookingStepActionsProps {
  showBack?: boolean;
  backLabel?: string;
  continueLabel: string;
  onBack?: () => void;
  onContinue: () => void;
  continueDisabled?: boolean;
  className?: string;
}

export default function BookingStepActions({
  showBack = false,
  backLabel = "Back",
  continueLabel,
  onBack,
  onContinue,
  continueDisabled = false,
  className = "",
}: BookingStepActionsProps) {
  return (
    <div
      className={`flex w-full px-[var(--space-20)] lg:px-0 ${
        showBack
          ? "flex-col-reverse gap-[var(--space-12)] sm:flex-row sm:items-center"
          : "flex-col"
      } ${className}`}
    >
      {showBack && (
        <Button
          type="button"
          variant="tertiary"
          size="lg"
          onClick={onBack}
          leftIcon={<ArrowLeft size={18} weight="bold" />}
          className="w-full rounded-12 sm:w-auto"
        >
          {backLabel}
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
        className={showBack ? "w-full rounded-12 sm:flex-1" : "rounded-12"}
      >
        {continueLabel}
      </Button>
    </div>
  );
}
