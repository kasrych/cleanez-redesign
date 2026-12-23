type CornerCirclesVariant = "mint" | "light" | "accent" | "navy";

type CornerCirclesProps = {
  variant?: CornerCirclesVariant;
  className?: string;
};

const VARIANT_FILLS: Record<CornerCirclesVariant, string> = {
  mint: "var(--surface-primary-mint)",
  light: "var(--primitive-brand-mint-200)",
  accent: "var(--surface-accent)",
  navy: "var(--overlay-subtle-on-primary)",
};

export default function CornerCircles({
  variant = "mint",
  className = "",
}: CornerCirclesProps) {
  const fill = VARIANT_FILLS[variant];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="300" cy="300" r="300" fill={fill} fillOpacity="0.22" />
      <circle cx="300" cy="300" r="230" fill={fill} fillOpacity="0.22" />
      <circle cx="300" cy="300" r="160" fill={fill} fillOpacity="0.24" />
      <circle cx="300" cy="300" r="95" fill={fill} fillOpacity="0.26" />
    </svg>
  );
}
