import type { ButtonHTMLAttributes, ReactNode } from "react";

export type IconButtonVariant =
  | "on-primary"
  | "primary"
  | "tertiary"
  | "brand"
  | "default";

export type IconButtonSize = "lg" | "md" | "sm";

export type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-label" | "children"
> & {
  "aria-label": string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  icon?: ReactNode;
  children?: ReactNode;
};

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  "on-primary":
    "bg-surface-primary-hover text-icon-primary hover:bg-button-secondary-hover active:shadow-click-inner",
  primary:
    "bg-button-primary text-icon-on-primary hover:bg-button-primary-hover active:shadow-click-inner",
  tertiary:
    "bg-overlay-subtle-on-primary text-icon-on-primary hover:bg-surface-secondary/15 active:shadow-click-inner",
  brand:
    "bg-button-brand text-icon-primary hover:bg-button-brand-hover active:shadow-click-inner",
  default:
    "border border-border-secondary bg-surface-secondary text-icon-primary hover:bg-surface-primary-hover active:shadow-click-inner",
};

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  lg: "size-[44px] [&>svg]:size-6",
  md: "size-8 [&>svg]:size-4",
  sm: "size-6 [&>svg]:size-4",
};

const BASE_CLASSES =
  "inline-flex shrink-0 items-center justify-center rounded-full select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy";

const DISABLED_CLASSES =
  "cursor-not-allowed pointer-events-none border-transparent bg-surface-primary-hover text-icon-disabled";

export type GetIconButtonClassesOptions = {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  className?: string;
};

export function getIconButtonClasses({
  variant = "default",
  size = "lg",
  disabled = false,
  className = "",
}: GetIconButtonClassesOptions = {}): string {
  return [
    BASE_CLASSES,
    SIZE_CLASSES[size],
    disabled ? DISABLED_CLASSES : `${VARIANT_CLASSES[variant]} cursor-pointer`,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function IconButton({
  variant = "default",
  size = "lg",
  icon,
  children,
  disabled = false,
  type = "button",
  className = "",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={getIconButtonClasses({ variant, size, disabled, className })}
      {...rest}
    >
      {children ?? icon}
    </button>
  );
}
