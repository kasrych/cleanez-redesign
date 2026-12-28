"use client";

import { useId, useState } from "react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import TextInput from "@/components/ui/TextInput";

export interface ContactDetailsState {
  fullName: string;
  email: string;
  mobileNumber: string;
}

export type ContactDetailsField = keyof ContactDetailsState;

export type ContactDetailsErrors = Partial<
  Record<ContactDetailsField, string>
>;

export const INITIAL_CONTACT_DETAILS: ContactDetailsState = {
  fullName: "",
  email: "",
  mobileNumber: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PH_MOBILE_REGEX = /^9\d{9}$/;

export function formatPhMobileNumber(raw: string): string {
  let digits = raw.replace(/\D/g, "");

  if (digits.startsWith("63") && digits.length > 10) {
    digits = digits.slice(2);
  } else if (digits.startsWith("09")) {
    digits = digits.slice(1);
  }

  digits = digits.slice(0, 10);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

export function validateContactField(
  field: ContactDetailsField,
  rawValue: string
): string | undefined {
  const trimmed = rawValue.trim();

  if (field === "fullName") {
    if (!trimmed) return "Please enter your full name.";
    if (trimmed.length < 2) return "Please enter at least 2 characters.";
    return undefined;
  }

  if (field === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_REGEX.test(trimmed)) {
      return "Please enter a valid email address (e.g., name@example.com).";
    }
    return undefined;
  }

  if (field === "mobileNumber") {
    if (!trimmed) return "Please enter your mobile number.";
    const normalized = trimmed.replace(/[\s-]/g, "");
    if (!PH_MOBILE_REGEX.test(normalized)) {
      return "Please enter a valid PH mobile number (e.g., +63 9XX XXX XXXX).";
    }
    return undefined;
  }

  return undefined;
}

export function validateContactDetails(
  details: ContactDetailsState
): ContactDetailsErrors {
  const errors: ContactDetailsErrors = {};
  const fullNameError = validateContactField("fullName", details.fullName);
  const emailError = validateContactField("email", details.email);
  const mobileError = validateContactField("mobileNumber", details.mobileNumber);

  if (fullNameError) errors.fullName = fullNameError;
  if (emailError) errors.email = emailError;
  if (mobileError) errors.mobileNumber = mobileError;

  return errors;
}

export function isContactDetailsValid(details: ContactDetailsState): boolean {
  return Object.keys(validateContactDetails(details)).length === 0;
}

export interface ContactDetailsSectionProps {
  value: ContactDetailsState;
  onChange: (next: ContactDetailsState) => void;
  showAllErrors?: boolean;
  className?: string;
}

export default function ContactDetailsSection({
  value,
  onChange,
  showAllErrors = false,
  className = "",
}: ContactDetailsSectionProps) {
  const headingId = useId();
  const [touched, setTouched] = useState<Record<ContactDetailsField, boolean>>({
    fullName: false,
    email: false,
    mobileNumber: false,
  });

  const handleFieldChange = (field: ContactDetailsField, nextVal: string) => {
    onChange({
      ...value,
      [field]: nextVal,
    });
  };

  const handleFieldBlur = (field: ContactDetailsField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const getVisibleError = (field: ContactDetailsField): string | undefined => {
    if (!touched[field] && !showAllErrors) return undefined;
    return validateContactField(field, value[field]);
  };

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-16)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="01"
        title="Your contact details"
        helperText="We will send your booking confirmation and crew arrival updates here."
      />

      <div className="flex w-full flex-col gap-[var(--space-12)]">
        {/* Row 1: Full Name (always full width) */}
        <TextInput
          id="field-fullName"
          containerClassName="scroll-mt-28"
          size="lg"
          label="Full Name"
          required
          placeholder="e.g., Juan Dela Cruz"
          autoComplete="name"
          value={value.fullName}
          onChange={(event) =>
            handleFieldChange("fullName", event.target.value)
          }
          onBlur={() => handleFieldBlur("fullName")}
          error={getVisibleError("fullName")}
        />

        {/* Row 2: Email Address + Mobile Number */}
        <div className="grid w-full grid-cols-1 gap-[var(--space-12)] md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <TextInput
            id="field-email"
            containerClassName="scroll-mt-28"
            size="lg"
            type="email"
            inputMode="email"
            autoComplete="email"
            label="Email Address"
            required
            placeholder="name@example.com"
            value={value.email}
            onChange={(event) => handleFieldChange("email", event.target.value)}
            onBlur={() => handleFieldBlur("email")}
            error={getVisibleError("email")}
          />

          <TextInput
            id="field-mobileNumber"
            containerClassName="scroll-mt-28"
            size="lg"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            label="Mobile Number"
            required
            prefix="+63"
            placeholder="9XX XXX XXXX"
            value={value.mobileNumber}
            onChange={(event) =>
              handleFieldChange(
                "mobileNumber",
                formatPhMobileNumber(event.target.value)
              )
            }
            onBlur={() => handleFieldBlur("mobileNumber")}
            error={getVisibleError("mobileNumber")}
          />
        </div>
      </div>
    </section>
  );
}
