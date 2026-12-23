import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export type ArrowButtonVariant = "primary" | "brand" | "secondary";
export type ArrowButtonSize = "lg" | "md" | "sm" | "xs";

type SharedArrowButtonProps = {
  variant?: ArrowButtonVariant;
  size?: ArrowButtonSize;
  icon?: ReactNode;
  inverted?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
};

type ArrowButtonAsDivProps = SharedArrowButtonProps & {
  asDiv: true;
  href?: undefined;
} & Omit<HTMLAttributes<HTMLDivElement>, keyof SharedArrowButtonProps>;

type ArrowButtonAsLinkProps = SharedArrowButtonProps & {
  asDiv?: false;
  href: string;
} & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof SharedArrowButtonProps | "href"
  >;

type ArrowButtonAsButtonProps = SharedArrowButtonProps & {
  asDiv?: false;
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedArrowButtonProps>;

export type ArrowButtonProps =
  | ArrowButtonAsDivProps
  | ArrowButtonAsLinkProps
  | ArrowButtonAsButtonProps;

type VariantStyle = {
  container: string;
  iconBox: string;
  invertedContainer: string;
  invertedIconBox: string;
};

const VARIANT_STYLES: Record<ArrowButtonVariant, VariantStyle> = {
  primary: {
    container:
      "bg-button-primary text-text-subtle-accent-on-primary hover:bg-button-brand hover:text-text-primary active:shadow-click-inner",
    iconBox:
      "bg-button-brand text-icon-primary group-hover:bg-button-primary group-hover:text-text-subtle-accent-on-primary",
    invertedContainer: "bg-button-brand text-text-primary",
    invertedIconBox: "bg-button-primary text-text-subtle-accent-on-primary",
  },
  brand: {
    container:
      "bg-button-brand text-text-primary hover:bg-button-primary hover:text-text-subtle-accent-on-primary active:shadow-click-inner",
    iconBox:
      "bg-button-primary text-text-subtle-accent-on-primary group-hover:bg-button-brand group-hover:text-icon-primary",
    invertedContainer: "bg-button-primary text-text-subtle-accent-on-primary",
    invertedIconBox: "bg-button-brand text-icon-primary",
  },
  secondary: {
    container:
      "bg-button-secondary border border-border-secondary text-text-primary hover:bg-surface-primary-hover active:shadow-click-inner",
    iconBox: "bg-button-secondary text-icon-primary",
    invertedContainer:
      "bg-surface-primary-hover border border-border-secondary text-text-primary",
    invertedIconBox: "bg-button-secondary text-icon-primary",
  },
};

type SizeStyle = {
  container: string;
  iconBox: string;
  iconSize: string;
};

const SIZE_STYLES: Record<ArrowButtonSize, SizeStyle> = {
  lg: {
    container:
      "h-12 min-h-12 py-[var(--space-4)] pl-[var(--space-16)] pr-[var(--space-4)] gap-[var(--space-8)] rounded-4 type-body-regular font-bold",
    iconBox: "size-10 rounded-4",
    iconSize: "size-5",
  },
  md: {
    container:
      "h-10 min-h-10 py-[var(--space-4)] pl-[var(--space-16)] pr-[var(--space-4)] gap-[var(--space-8)] rounded-4 type-body-regular font-bold",
    iconBox: "size-8 rounded-4",
    iconSize: "size-4",
  },
  sm: {
    container:
      "h-9 min-h-9 py-[var(--space-4)] pl-[var(--space-16)] pr-[var(--space-4)] gap-[var(--space-8)] rounded-4 type-body-regular font-bold",
    iconBox: "size-7 rounded-4",
    iconSize: "size-4",
  },
  xs: {
    container:
      "h-8 min-h-8 py-[var(--space-4)] pl-[var(--space-12)] pr-[var(--space-4)] gap-[var(--space-8)] rounded-4 type-body-sm font-bold",
    iconBox: "size-6 rounded-4",
    iconSize: "size-3.5",
  },
};

const BASE_CONTAINER_CLASSES =
  "group inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy";

const BASE_ICON_BOX_CLASSES =
  "inline-flex shrink-0 items-center justify-center transition-colors duration-200";

export default function ArrowButton({
  variant = "primary",
  size = "lg",
  icon,
  inverted = false,
  fullWidth = false,
  disabled = false,
  children,
  className = "",
  ...rest
}: ArrowButtonProps) {
  const variantStyle = VARIANT_STYLES[variant];
  const sizeStyle = SIZE_STYLES[size];

  const isDiv = "asDiv" in rest && rest.asDiv === true;

  const containerColorClasses = disabled
    ? "bg-button-disabled text-text-disabled cursor-not-allowed"
    : inverted
      ? variantStyle.invertedContainer
      : `${variantStyle.container} ${isDiv ? "" : "cursor-pointer"}`;

  const iconBoxColorClasses = disabled
    ? "bg-transparent text-icon-disabled"
    : inverted
      ? variantStyle.invertedIconBox
      : variantStyle.iconBox;

  const containerClasses = [
    BASE_CONTAINER_CLASSES,
    sizeStyle.container,
    containerColorClasses,
    fullWidth ? "w-full justify-between" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const iconBoxClasses = [
    BASE_ICON_BOX_CLASSES,
    sizeStyle.iconBox,
    iconBoxColorClasses,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      <span className={iconBoxClasses}>
        {icon ?? (
          <ArrowRight
            weight="bold"
            aria-hidden="true"
            className={sizeStyle.iconSize}
          />
        )}
      </span>
    </>
  );

  if (isDiv) {
    const { asDiv: _asDiv, ...divProps } = rest as Omit<
      ArrowButtonAsDivProps,
      keyof SharedArrowButtonProps
    >;
    void _asDiv;
    return (
      <div className={containerClasses} {...divProps}>
        {content}
      </div>
    );
  }

  if ("href" in rest && rest.href !== undefined) {
    const { asDiv: _asDiv, href, ...linkProps } = rest as Omit<
      ArrowButtonAsLinkProps,
      keyof SharedArrowButtonProps
    >;
    void _asDiv;

    if (!disabled) {
      return (
        <Link href={href} className={containerClasses} {...linkProps}>
          {content}
        </Link>
      );
    }

    return (
      <button type="button" disabled className={containerClasses}>
        {content}
      </button>
    );
  }

  const {
    asDiv: _asDiv,
    type = "button",
    ...buttonProps
  } = rest as Omit<ArrowButtonAsButtonProps, keyof SharedArrowButtonProps>;
  void _asDiv;

  return (
    <button
      type={type}
      disabled={disabled}
      className={containerClasses}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
