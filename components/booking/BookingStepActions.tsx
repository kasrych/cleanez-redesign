"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import Button from "@/components/ui/Button";

export interface BookingStepActionsProps {
  showBack?: boolean;
  continueLabel: string;
  shortContinueLabel?: string;
  onBack?: () => void;
  onContinue: () => void;
  onDisabledContinue?: () => void;
  continueDisabled?: boolean;
  className?: string;
}

export default function BookingStepActions({
  showBack = false,
  continueLabel,
  shortContinueLabel = "Continue",
  onBack,
  onContinue,
  onDisabledContinue,
  continueDisabled = false,
  className = "",
}: BookingStepActionsProps) {
  const isSoftDisabled = continueDisabled && Boolean(onDisabledContinue);

  const handlePrimaryClick = () => {
    if (isSoftDisabled) {
      onDisabledContinue?.();
      return;
    }
    if (!continueDisabled) {
      onContinue();
    }
  };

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
        disabled={continueDisabled && !isSoftDisabled}
        aria-disabled={isSoftDisabled ? true : undefined}
        onClick={handlePrimaryClick}
        aria-label={continueLabel}
        rightIcon={<ArrowRight size={18} weight="bold" aria-hidden="true" />}
        className={`${
          showBack
            ? "min-w-0 flex-1 rounded-12 px-[var(--space-16)] sm:px-[var(--space-24)]"
            : "min-w-0 rounded-12 px-[var(--space-16)] sm:px-[var(--space-24)]"
        } ${
          isSoftDisabled
            ? "cursor-pointer bg-button-disabled text-text-disabled hover:bg-button-disabled active:shadow-none"
            : ""
        }`}
      >
        <span className="min-[390px]:hidden">{shortContinueLabel}</span>
        <span className="hidden min-[390px]:inline">{continueLabel}</span>
      </Button>
    </div>
  );
}
