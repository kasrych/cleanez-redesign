"use client";

import Image from "next/image";

export interface PaymentLogoItem {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export const PAYMENT_LOGOS = {
  gcash: {
    src: "/icons/gcash.svg",
    alt: "GCash",
    width: 24,
    height: 24,
    className: "h-5 w-auto",
  },
  maya: {
    src: "/icons/maya.svg",
    alt: "Maya",
    width: 64,
    height: 20,
    className: "h-[18px] w-auto",
  },
  visa: {
    src: "/icons/visa.svg",
    alt: "Visa",
    width: 48,
    height: 16,
    className: "h-4 w-auto",
  },
  mastercard: {
    src: "/icons/mastercard.svg",
    alt: "Mastercard",
    width: 32,
    height: 20,
    className: "h-5 w-auto",
  },
} as const satisfies Record<string, PaymentLogoItem>;

export interface PaymentOptionCardProps {
  id?: string;
  title: string;
  description?: string;
  logos: readonly PaymentLogoItem[];
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  className?: string;
}

export default function PaymentOptionCard({
  id,
  title,
  description,
  logos,
  selected,
  onSelect,
  disabled = false,
  className = "",
}: PaymentOptionCardProps) {
  const stateClasses = disabled
    ? "cursor-not-allowed border-border-disabled bg-surface-disabled opacity-60"
    : selected
      ? "cursor-pointer border-border-brand-navy bg-surface-primary-mint ring-1 ring-inset ring-border-brand-navy"
      : "cursor-pointer border-border-primary bg-surface-secondary lg:hover:border-border-brand-navy/60";

  return (
    <button
      id={id}
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={() => {
        if (!disabled) onSelect();
      }}
      className={`flex w-full flex-col gap-[var(--space-8)] rounded-4 border p-[var(--space-16)] text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${stateClasses} ${className}`}
    >
      {/* Top Header Row: Radio + Title (Left) & Logos (Right) */}
      <div className="flex w-full items-center justify-between gap-[var(--space-12)]">
        <div className="flex min-w-0 flex-1 items-center gap-[var(--space-12)]">
          <span
            aria-hidden="true"
            className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-secondary transition-colors duration-200 ${
              selected
                ? "border-2 border-border-brand-navy"
                : "border border-border-secondary"
            }`}
          >
            {selected && (
              <span className="size-2.5 rounded-full bg-icon-brand" />
            )}
          </span>

          <span className="type-body-regular min-w-0 truncate font-bold text-text-primary">
            {title}
          </span>
        </div>

        {logos.length > 0 && (
          <div className="flex shrink-0 items-center gap-[var(--space-8)]">
            {logos.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={logo.width ?? 48}
                height={logo.height ?? 20}
                className={`object-contain ${logo.className ?? "h-5 w-auto"}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Conditional Description: Indented 36px (24px radio + 12px gap) to align flush with title */}
      {selected && description && (
        <p className="type-body-sm w-full pl-[36px] text-text-body-secondary">
          {description}
        </p>
      )}
    </button>
  );
}
