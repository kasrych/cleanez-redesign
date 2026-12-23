import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "brand" | "secondary" | "tertiary";
export type ButtonSize = "lg" | "md" | "sm" | "xs";

type SharedButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
  className?: string;
};

type ButtonAsButtonProps = SharedButtonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedButtonProps>;

type ButtonAsLinkProps = SharedButtonProps & {
  href: string;
} & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof SharedButtonProps | "href"
  >;

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const VARIANT_CLASSES: Record<
  ButtonVariant,
  { enabled: string; disabled: string }
> = {
  primary: {
    enabled:
      "bg-button-primary text-text-on-primary hover:bg-button-primary-hover active:shadow-click-inner",
    disabled: "bg-button-disabled text-text-disabled",
  },
  brand: {
    enabled:
      "bg-button-brand text-text-primary hover:bg-button-brand-hover active:shadow-click-inner",
    disabled: "bg-button-disabled text-text-disabled",
  },
  secondary: {
    enabled:
      "bg-button-secondary text-text-primary hover:bg-button-secondary-hover active:shadow-click-inner",
    disabled: "bg-button-disabled text-text-disabled",
  },
  tertiary: {
    enabled:
      "bg-transparent border border-border-secondary text-text-primary hover:bg-button-tertiary-hover active:shadow-click-inner",
    disabled: "bg-transparent border border-border-disabled text-text-disabled",
  },
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  lg: "h-12 min-h-12 px-[var(--space-24)] gap-[var(--space-8)] rounded-4 type-body-regular font-bold",
  md: "h-10 min-h-10 px-[var(--space-16)] gap-[var(--space-8)] rounded-4 type-body-regular font-bold",
  sm: "h-8 min-h-8 px-[var(--space-12)] gap-[var(--space-4)] rounded-4 type-body-sm font-bold",
  xs: "h-6 min-h-6 px-[var(--space-8)] gap-[var(--space-4)] rounded-4 type-body-sm font-bold",
};

const BASE_CLASSES =
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy";

export type GetButtonClassesOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
};

export function getButtonClasses({
  variant = "primary",
  size = "lg",
  fullWidth = false,
  disabled = false,
  className = "",
}: GetButtonClassesOptions = {}): string {
  const variantClasses = disabled
    ? `${VARIANT_CLASSES[variant].disabled} cursor-not-allowed`
    : `${VARIANT_CLASSES[variant].enabled} cursor-pointer`;

  return [
    BASE_CLASSES,
    SIZE_CLASSES[size],
    variantClasses,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function Button({
  variant = "primary",
  size = "lg",
  fullWidth = false,
  disabled = false,
  leftIcon,
  rightIcon,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const classes = getButtonClasses({
    variant,
    size,
    fullWidth,
    disabled,
    className,
  });

  const content = (
    <>
      {leftIcon && (
        <span className="inline-flex shrink-0 items-center justify-center">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 items-center justify-center">
          {rightIcon}
        </span>
      )}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest;

    if (!disabled) {
      return (
        <Link href={href} className={classes} {...linkProps}>
          {content}
        </Link>
      );
    }

    return (
      <button type="button" disabled className={classes}>
        {content}
      </button>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<
    ButtonAsButtonProps,
    keyof SharedButtonProps
  >;

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
