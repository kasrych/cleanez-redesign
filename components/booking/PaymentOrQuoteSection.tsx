"use client";

import { useId } from "react";
import {
  ChatText,
  EnvelopeSimple,
  PhoneCall,
  ShieldCheck,
} from "@phosphor-icons/react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import PaymentOptionCard, {
  PAYMENT_LOGOS,
  type PaymentLogoItem,
} from "@/components/booking/PaymentOptionCard";
import SelectionCard from "@/components/booking/SelectionCard";

export type PaymentMethod = "gcash" | "maya" | "card";
export type QuoteDeliveryChannel = "email" | "viber" | "sms";

interface PaymentMethodOption {
  id: PaymentMethod;
  title: string;
  description: string;
  logos: readonly PaymentLogoItem[];
}

export const PAYMENT_METHOD_OPTIONS: readonly PaymentMethodOption[] = [
  {
    id: "gcash",
    title: "GCash",
    description:
      "You will be redirected to GCash (or shown a scannable QR Ph code) to securely authorize your reservation deposit.",
    logos: [PAYMENT_LOGOS.gcash],
  },
  {
    id: "maya",
    title: "Maya",
    description:
      "You will be redirected to Maya (or shown a scannable QR Ph code) to securely authorize your reservation deposit.",
    logos: [PAYMENT_LOGOS.maya],
  },
  {
    id: "card",
    title: "Debit or Credit Card",
    description:
      "Pay securely with Visa or Mastercard via our encrypted checkout to authorize your reservation deposit.",
    logos: [PAYMENT_LOGOS.visa, PAYMENT_LOGOS.mastercard],
  },
];

export interface PaymentOrQuoteSectionProps {
  isCustomQuote: boolean;
  paymentMethod: PaymentMethod | null;
  quoteDeliveryChannel: QuoteDeliveryChannel | null;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onQuoteDeliveryChannelChange: (channel: QuoteDeliveryChannel) => void;
  contactEmail: string;
  contactMobile: string;
  showError?: boolean;
  className?: string;
}

export default function PaymentOrQuoteSection({
  isCustomQuote,
  paymentMethod,
  quoteDeliveryChannel,
  onPaymentMethodChange,
  onQuoteDeliveryChannelChange,
  contactEmail,
  contactMobile,
  showError = false,
  className = "",
}: PaymentOrQuoteSectionProps) {
  const headingId = useId();
  const formattedMobile = contactMobile.trim()
    ? `+63 ${contactMobile.trim()}`
    : "+63 —";
  const formattedEmail = contactEmail.trim() || "—";

  const quoteChannels: readonly {
    id: QuoteDeliveryChannel;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "email",
      title: "Email",
      description: formattedEmail,
      icon: <EnvelopeSimple weight="regular" />,
    },
    {
      id: "viber",
      title: "Viber",
      description: formattedMobile,
      icon: <PhoneCall weight="regular" />,
    },
    {
      id: "sms",
      title: "SMS",
      description: formattedMobile,
      icon: <ChatText weight="regular" />,
    },
  ];

  const errorMessage = !showError
    ? undefined
    : isCustomQuote
      ? !quoteDeliveryChannel
        ? "Please select how you would like to receive your custom quote."
        : undefined
      : !paymentMethod
        ? "Please select a payment method to reserve your crew."
        : undefined;

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-16)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="02"
        title={
          isCustomQuote
            ? "Where should we send your custom quote?"
            : "Reserve your crew"
        }
        helperText={
          isCustomQuote
            ? "Select how you prefer to receive your tailored crew plan and rate proposal within 2 hours."
            : "Pay the deposit to lock in your schedule. The remaining balance is collected only after your walkthrough."
        }
      />

      {isCustomQuote ? (
        <div
          id="field-paymentOrQuote"
          className="flex w-full scroll-mt-28 flex-col gap-[var(--space-8)]"
        >
          <div
            role="radiogroup"
            aria-labelledby={headingId}
            className="grid w-full grid-cols-1 gap-[var(--space-8)] md:grid-cols-3 md:gap-[var(--space-12)] lg:grid-cols-1 lg:gap-[var(--space-8)] xl:grid-cols-3 xl:gap-[var(--space-12)]"
          >
            {quoteChannels.map((channel) => (
              <SelectionCard
                key={channel.id}
                title={channel.title}
                description={channel.description}
                icon={channel.icon}
                hideRadio
                iconRowOnCompact
                selected={quoteDeliveryChannel === channel.id}
                onSelect={() => onQuoteDeliveryChannelChange(channel.id)}
                className="[&_span:last-child]:truncate"
              />
            ))}
          </div>

          {errorMessage && (
            <p role="alert" className="type-body-sm text-text-error">
              {errorMessage}
            </p>
          )}
        </div>
      ) : (
        <div
          id="field-paymentOrQuote"
          className="flex w-full scroll-mt-28 flex-col gap-[var(--space-12)]"
        >
          <div
            role="radiogroup"
            aria-labelledby={headingId}
            className="flex w-full flex-col gap-[var(--space-12)]"
          >
            {PAYMENT_METHOD_OPTIONS.map((option) => (
              <PaymentOptionCard
                key={option.id}
                title={option.title}
                description={option.description}
                logos={option.logos}
                selected={paymentMethod === option.id}
                onSelect={() => onPaymentMethodChange(option.id)}
              />
            ))}
          </div>

          {errorMessage && (
            <p role="alert" className="type-body-sm text-text-error">
              {errorMessage}
            </p>
          )}

          <div className="flex w-full items-start gap-[var(--space-8)]">
            <ShieldCheck
              size={18}
              weight="regular"
              aria-hidden="true"
              className="mt-[2px] shrink-0 text-icon-primary"
            />
            <p className="type-body-sm min-w-0 flex-1 text-text-body-secondary">
              Encrypted checkout via PCI-DSS compliant gateway
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
