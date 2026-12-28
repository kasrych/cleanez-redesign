"use client";

import { useId } from "react";
import Link from "next/link";
import { Check } from "@phosphor-icons/react";

export interface TermsAgreementCheckboxProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  showError?: boolean;
  className?: string;
}

export default function TermsAgreementCheckbox({
  id,
  checked,
  onChange,
  showError = false,
  className = "",
}: TermsAgreementCheckboxProps) {
  const generatedId = useId();
  const checkboxId = `${generatedId}-checkbox`;
  const errorId = `${generatedId}-error`;
  const hasError = showError && !checked;

  return (
    <div
      id={id}
      className={`flex w-full scroll-mt-28 flex-col gap-[var(--space-8)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <label
        htmlFor={checkboxId}
        className="group flex w-full cursor-pointer items-start gap-[var(--space-12)] select-none"
      >
        <input
          id={checkboxId}
          type="checkbox"
          checked={checked}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="peer sr-only"
        />

        {/* Custom Checkbox matching AccordionItem 1:1 */}
        <span
          aria-hidden="true"
          className={`mt-[2px] inline-flex size-5 shrink-0 items-center justify-center rounded-4 border transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-border-brand-navy md:mt-0 md:size-6 ${
            checked
              ? "border-border-brand-navy bg-surface-brand text-icon-on-primary"
              : hasError
                ? "border-border-error bg-surface-secondary"
                : "border-border-secondary bg-surface-secondary lg:group-hover:border-border-brand-navy/60"
          }`}
        >
          {checked && <Check size={14} weight="bold" />}
        </span>

        <span className="type-body-regular min-w-0 flex-1 text-text-body-secondary">
          I agree to CleanEZ&apos;s{" "}
          <Link
            href="/terms-of-service"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="rounded-2 text-text-primary underline underline-offset-2 transition-colors duration-150 hover:text-text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="rounded-2 text-text-primary underline underline-offset-2 transition-colors duration-150 hover:text-text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {hasError && (
        <p id={errorId} role="alert" className="type-body-sm text-text-error">
          Please agree to CleanEZ&apos;s Terms of Service and Privacy Policy to
          continue.
        </p>
      )}
    </div>
  );
}
