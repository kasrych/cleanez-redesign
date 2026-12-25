type CornerCirclesVariant = "mint" | "light" | "accent" | "navy";

type CornerCirclesProps = {
  variant?: CornerCirclesVariant;
  className?: string;
};

const VARIANT_FILLS: Record<CornerCirclesVariant, string> = {
  mint: "var(--surface-primary-mint)",
  light: "var(--primitive-brand-mint-200)",
  accent: "var(--surface-accent)",
  navy: "var(--surface-secondary)",
};

const DEFAULT_OPACITIES = [0.22, 0.22, 0.24, 0.26] as const;
const NAVY_OPACITIES = [0.03, 0.04, 0.05, 0.07] as const;

export default function CornerCircles({
  variant = "mint",
  className = "",
}: CornerCirclesProps) {
  const fill = VARIANT_FILLS[variant];
  const [o1, o2, o3, o4] =
    variant === "navy" ? NAVY_OPACITIES : DEFAULT_OPACITIES;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="300" cy="300" r="300" fill={fill} fillOpacity={o1} />
      <circle cx="300" cy="300" r="230" fill={fill} fillOpacity={o2} />
      <circle cx="300" cy="300" r="160" fill={fill} fillOpacity={o3} />
      <circle cx="300" cy="300" r="95" fill={fill} fillOpacity={o4} />
    </svg>
  );
}
