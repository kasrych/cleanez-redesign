"use client";

import { useEffect, useMemo, useState } from "react";
import { LockSimple, PaperPlaneTilt } from "@phosphor-icons/react";
import type { PaymentMethod } from "@/components/booking/PaymentOrQuoteSection";

const PAYMENT_GATEWAY_LABELS: Record<PaymentMethod, string> = {
  gcash: "GCash",
  maya: "Maya",
  card: "Card gateway",
};

export interface BookingProcessingStateProps {
  isCustomQuote: boolean;
  paymentMethod: PaymentMethod | null;
  className?: string;
}

export default function BookingProcessingState({
  isCustomQuote,
  paymentMethod,
  className = "",
}: BookingProcessingStateProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  const statusMessages = useMemo(() => {
    if (isCustomQuote) {
      return [
        "Packaging your property details...",
        "Routing to our dispatch specialists...",
        "Finalizing your quote request...",
      ];
    }

    const gateway = paymentMethod
      ? PAYMENT_GATEWAY_LABELS[paymentMethod]
      : "payment gateway";

    return [
      `Connecting to ${gateway}...`,
      "Authorizing your reservation deposit...",
      "Locking in your cleaning crew...",
    ];
  }, [isCustomQuote, paymentMethod]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setMessageIndex((prev) =>
        prev < statusMessages.length - 1 ? prev + 1 : prev
      );
    }, 800);

    return () => window.clearInterval(intervalId);
  }, [statusMessages.length]);

  const activeMessage =
    statusMessages[Math.min(messageIndex, statusMessages.length - 1)];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`mx-auto flex w-full max-w-lg flex-col items-center gap-[var(--space-24)] px-[var(--space-20)] py-[var(--space-24)] lg:px-0 ${className}`}
    >
      <div className="flex w-full flex-col items-center gap-[var(--space-24)] rounded-12 border border-border-secondary bg-surface-secondary px-[var(--space-24)] py-[var(--space-48)] text-center shadow-xs">
        {/* Micro-Animated Loader */}
        <div className="relative flex size-20 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-pulse rounded-full bg-surface-accent/50"
          />
          <span
            aria-hidden="true"
            className="absolute inset-1 animate-spin rounded-full border-2 border-border-primary border-t-border-brand-navy border-r-border-brand-mint"
          />
          <span className="relative z-10 inline-flex size-14 items-center justify-center rounded-full bg-surface-primary-mint text-icon-primary">
            {isCustomQuote ? (
              <PaperPlaneTilt size={26} weight="regular" aria-hidden="true" />
            ) : (
              <LockSimple size={26} weight="regular" aria-hidden="true" />
            )}
          </span>
        </div>

        {/* Staged Status Copy */}
        <div className="flex flex-col items-center gap-[var(--space-8)]">
          <h2
            key={messageIndex}
            className="type-h6 animate-status-fade text-text-primary"
          >
            {activeMessage}
          </h2>
          <p className="type-body-sm text-text-body-secondary">
            Please keep this window open.
          </p>
        </div>
      </div>
    </div>
  );
}
