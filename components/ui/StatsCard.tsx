import type { ReactNode } from "react";
import CornerCircles from "@/components/ui/CornerCircles";

export type StatsCardOrientation = "responsive" | "vertical" | "horizontal";

export type StatsCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  orientation?: StatsCardOrientation;
  className?: string;
};

const ORIENTATION_CLASSES: Record<StatsCardOrientation, string> = {
  responsive:
    "flex-row items-start gap-[var(--space-20)] p-[var(--space-20)] md:flex-col md:gap-[var(--space-12)] md:p-[var(--space-32)]",
  horizontal: "flex-row items-start gap-[var(--space-20)] p-[var(--space-20)]",
  vertical: "flex-col items-start gap-[var(--space-12)] p-[var(--space-32)]",
};

export default function StatsCard({
  icon,
  title,
  description,
  orientation = "responsive",
  className = "",
}: StatsCardProps) {
  return (
    <div
      className={`relative flex overflow-hidden rounded-8 bg-surface-accent ${ORIENTATION_CLASSES[orientation]} ${className}`}
    >
      {/* Concentric Circle Graphics Accent (top-right, clipped by card) */}
      <CornerCircles
        variant="mint"
        className="absolute -top-[262px] -right-[250px] z-0 size-[400px]"
      />

      {/* Navy Icon Badge */}
      <div className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-8 bg-surface-brand p-[var(--space-8)] text-icon-on-primary">
        {icon}
      </div>

      {/* Title & Description */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col items-start gap-[var(--space-4)]">
        <h3 className="type-h6 w-full text-text-primary">{title}</h3>
        <p className="type-body-regular w-full text-text-body-primary">
          {description}
        </p>
      </div>
    </div>
  );
}
