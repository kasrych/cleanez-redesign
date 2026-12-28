"use client";

import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type TextareaHTMLAttributes,
} from "react";

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  required?: boolean;
  optional?: boolean;
  helperText?: string;
  error?: string | boolean;
  success?: boolean | string;
  showCount?: boolean;
  className?: string;
  textareaClassName?: string;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    {
      label,
      required = false,
      optional = false,
      helperText,
      error,
      success,
      rows = 4,
      maxLength,
      showCount = false,
      className = "",
      textareaClassName = "",
      id,
      disabled = false,
      readOnly = false,
      value,
      defaultValue,
      onChange,
      "aria-describedby": ariaDescribedByProp,
      ...rest
    },
    ref
  ) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const messageId = `${textareaId}-message`;

    const [uncontrolledLength, setUncontrolledLength] = useState<number>(() =>
      defaultValue !== undefined && defaultValue !== null
        ? String(defaultValue).length
        : 0
    );

    const currentLength =
      value !== undefined && value !== null
        ? String(value).length
        : uncontrolledLength;

    const hasError = Boolean(error);
    const hasSuccess = !hasError && Boolean(success);

    const errorMessage =
      typeof error === "string" && error.trim() !== "" ? error : null;
    const successMessage =
      !hasError && typeof success === "string" && success.trim() !== ""
        ? success
        : null;
    const bottomMessage = errorMessage ?? successMessage ?? helperText ?? null;
    const shouldShowCount = showCount && maxLength !== undefined;
    const hasBottomRow = Boolean(bottomMessage || shouldShowCount);

    const describedBy = [
      ariaDescribedByProp,
      bottomMessage ? messageId : undefined,
    ]
      .filter(Boolean)
      .join(" ");

    const stateClasses = disabled
      ? "cursor-not-allowed resize-none border-border-disabled bg-surface-disabled text-text-disabled placeholder:text-text-disabled"
      : hasError
        ? "resize-y border-border-error bg-surface-primary text-text-primary placeholder:text-text-body-secondary ring-1 ring-inset ring-border-error focus:border-border-error focus:ring-border-error"
        : hasSuccess
          ? "resize-y border-border-brand-mint bg-surface-primary text-text-primary placeholder:text-text-body-secondary ring-1 ring-inset ring-border-brand-mint focus:border-border-brand-mint focus:ring-border-brand-mint"
          : readOnly
            ? "resize-none border-border-primary bg-surface-primary text-text-primary placeholder:text-text-body-secondary"
            : "resize-y border-border-primary bg-surface-primary text-text-primary placeholder:text-text-body-secondary [&:not(:focus)]:lg:hover:border-border-brand-navy focus:border-border-brand-mint focus:hover:border-border-brand-mint focus:ring-1 focus:ring-inset focus:ring-border-brand-mint";

    const bottomMessageColorClass = disabled
      ? "text-text-disabled"
      : hasError
        ? "text-text-error"
        : hasSuccess
          ? "text-text-accent"
          : "text-text-body-secondary";

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
      if (value === undefined) {
        setUncontrolledLength(event.target.value.length);
      }
      onChange?.(event);
    };

    return (
      <div className={`flex w-full flex-col gap-[var(--space-4)] ${className}`}>
        {/* Optional Label */}
        {label && (
          <label
            htmlFor={textareaId}
            className={`type-body-sm font-medium ${
              disabled ? "text-text-disabled" : "text-text-primary"
            }`}
          >
            {label}
            {optional && !required && (
              <span className="ml-1 font-normal text-text-body-secondary">
                (Optional)
              </span>
            )}
            {required && (
              <span aria-hidden="true" className="ml-0.5 text-icon-required">
                *
              </span>
            )}
          </label>
        )}

        {/* Textarea Element */}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy || undefined}
          onChange={handleChange}
          className={`type-body-sm md:type-body-regular min-h-[104px] w-full rounded-4 border px-[var(--space-12)] py-[var(--space-12)] outline-none transition-colors duration-200 focus:outline-none md:px-[var(--space-16)] ${stateClasses} ${textareaClassName}`}
          {...rest}
        />

        {/* Optional Bottom Row: Helper / Error / Success Message + Character Count */}
        {hasBottomRow && (
          <div className="flex w-full items-start justify-between gap-[var(--space-12)]">
            {bottomMessage ? (
              <p
                id={messageId}
                role={hasError ? "alert" : undefined}
                className={`type-body-sm min-w-0 flex-1 ${bottomMessageColorClass}`}
              >
                {bottomMessage}
              </p>
            ) : (
              <span aria-hidden="true" />
            )}

            {shouldShowCount && (
              <span className="type-body-sm shrink-0 text-text-body-secondary tabular-nums">
                {currentLength}/{maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";

export default TextArea;
