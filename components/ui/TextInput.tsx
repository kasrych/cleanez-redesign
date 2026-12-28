"use client";

import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

export type TextInputSize = "sm" | "md" | "lg";

export interface TextInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  size?: TextInputSize;
  label?: string;
  labelSuffix?: ReactNode;
  required?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  helperText?: string;
  error?: string | boolean;
  success?: string | boolean;
  showCharCount?: boolean;
  containerClassName?: string;
}

const WRAPPER_SIZE_CLASSES: Record<TextInputSize, string> = {
  lg: "h-12 pl-[var(--space-16)] pr-[var(--space-12)] py-[var(--space-4)] gap-[var(--space-8)] rounded-4",
  md: "h-10 pl-[var(--space-12)] pr-[var(--space-12)] py-[var(--space-4)] gap-[var(--space-8)] rounded-4",
  sm: "h-8 pl-[var(--space-12)] pr-[var(--space-12)] py-[var(--space-4)] gap-[var(--space-8)] rounded-4",
};

const INPUT_TEXT_SIZE_CLASSES: Record<TextInputSize, string> = {
  lg: "type-body-regular",
  md: "type-body-regular",
  sm: "type-body-sm",
};

const ICON_SIZE_CLASSES: Record<TextInputSize, string> = {
  lg: "[&>svg]:size-5",
  md: "[&>svg]:size-[18px]",
  sm: "[&>svg]:size-4",
};

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput(
    {
      size = "md",
      label,
      labelSuffix,
      required = false,
      leftIcon,
      rightIcon,
      prefix,
      suffix,
      helperText,
      error,
      success,
      showCharCount = false,
      containerClassName = "",
      className = "",
      id,
      type = "text",
      disabled = false,
      readOnly = false,
      value,
      defaultValue,
      maxLength,
      onChange,
      "aria-describedby": ariaDescribedByProp,
      ...rest
    },
    ref
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;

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
    const shouldShowCharCount = showCharCount && maxLength !== undefined;
    const hasBottomRow = Boolean(bottomMessage || shouldShowCharCount);

    const describedBy = [
      ariaDescribedByProp,
      bottomMessage ? messageId : undefined,
    ]
      .filter(Boolean)
      .join(" ");

    const wrapperStateClasses = disabled
      ? "cursor-not-allowed border-border-disabled bg-surface-disabled"
      : hasError
        ? "border-border-error bg-surface-primary ring-1 ring-inset ring-border-error focus-within:border-border-error focus-within:ring-border-error"
        : hasSuccess
          ? "border-border-brand-mint bg-surface-primary ring-1 ring-inset ring-border-brand-mint focus-within:border-border-brand-mint focus-within:ring-border-brand-mint"
          : readOnly
            ? "border-border-primary bg-surface-primary"
            : "border-border-primary bg-surface-primary [&:not(:focus-within)]:lg:hover:border-border-brand-navy focus-within:border-border-brand-mint focus-within:hover:border-border-brand-mint focus-within:ring-1 focus-within:ring-inset focus-within:ring-border-brand-mint";

    const iconColorClass = disabled
      ? "text-icon-disabled"
      : "text-icon-primary-body";

    const affixColorClass = disabled
      ? "text-text-disabled"
      : "text-text-body-secondary";

    const bottomMessageColorClass = disabled
      ? "text-text-disabled"
      : hasError
        ? "text-text-error"
        : hasSuccess
          ? "text-text-accent"
          : "text-text-body-secondary";

    const numberClasses =
      type === "number"
        ? "tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        : "";

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      if (value === undefined) {
        setUncontrolledLength(event.target.value.length);
      }
      onChange?.(event);
    };

    return (
      <div
        className={`flex w-full flex-col gap-[var(--space-4)] ${containerClassName}`}
      >
        {/* Optional Label */}
        {label && (
          <label
            htmlFor={inputId}
            className={`type-body-sm font-medium ${
              disabled ? "text-text-disabled" : "text-text-primary"
            }`}
          >
            {label}
            {labelSuffix && (
              <span className="ml-1 font-normal text-text-body-secondary">
                {labelSuffix}
              </span>
            )}
            {required && (
              <span aria-hidden="true" className="ml-0.5 text-icon-required">
                *
              </span>
            )}
          </label>
        )}

        {/* Cohesive Bordered Input Wrapper */}
        <div
          className={`flex w-full items-center border transition-colors duration-200 ${WRAPPER_SIZE_CLASSES[size]} ${wrapperStateClasses}`}
        >
          {leftIcon && (
            <span
              className={`inline-flex shrink-0 items-center justify-center ${ICON_SIZE_CLASSES[size]} ${iconColorClass}`}
            >
              {leftIcon}
            </span>
          )}

          {prefix !== undefined && prefix !== null && (
            <span
              className={`shrink-0 whitespace-nowrap select-none ${INPUT_TEXT_SIZE_CLASSES[size]} ${affixColorClass}`}
            >
              {prefix}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            value={value}
            defaultValue={defaultValue}
            maxLength={maxLength}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy || undefined}
            onChange={handleChange}
            className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-text-body-secondary disabled:cursor-not-allowed disabled:text-text-disabled disabled:placeholder:text-text-disabled ${INPUT_TEXT_SIZE_CLASSES[size]} ${
              disabled ? "text-text-disabled" : "text-text-primary"
            } ${numberClasses} ${className}`}
            {...rest}
          />

          {suffix !== undefined && suffix !== null && (
            <span
              className={`shrink-0 whitespace-nowrap select-none ${INPUT_TEXT_SIZE_CLASSES[size]} ${affixColorClass}`}
            >
              {suffix}
            </span>
          )}

          {rightIcon && (
            <span
              className={`inline-flex shrink-0 items-center justify-center ${ICON_SIZE_CLASSES[size]} ${iconColorClass}`}
            >
              {rightIcon}
            </span>
          )}
        </div>

        {/* Optional Bottom Row: Helper / Error / Success Message + Live Character Count */}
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

            {shouldShowCharCount && (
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

TextInput.displayName = "TextInput";

export default TextInput;
