import type { ReactNode } from "react";
import CornerCircles from "@/components/ui/CornerCircles";

export type HowItWorksCardProps = {
  stepNumber: string;
  stepLabel: string;
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
};

export default function HowItWorksCard({
  stepNumber,
  stepLabel,
  icon,
  title,
  description,
  className = "",
}: HowItWorksCardProps) {
  return (
    <article
      className={`relative flex h-auto w-full flex-col items-start gap-[var(--how-it-works-card-gap)] overflow-hidden rounded-8 bg-surface-secondary px-[var(--card-padding-x)] py-[var(--card-padding-y)] shadow-xs ${className}`}
    >
      {/* Concentric Circle Graphics Accent (top-right, clipped by card) */}
      <CornerCircles
        variant="accent"
        className="absolute -top-[420px] -right-[405px] z-0 size-[580px]"
      />

      {/* Step Eyebrow */}
      <p className="type-body-tiny relative z-10 w-full text-text-body-secondary">
        {stepNumber} — {stepLabel}
      </p>

      {/* Icon Badge + Title & Description */}
      <div className="relative z-10 flex w-full flex-col items-start gap-[var(--space-16)]">
        <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-8 bg-overlay-subtle-on-brand p-[var(--space-8)] text-icon-primary">
          {icon}
        </div>

        <div className="flex w-full flex-col items-start gap-[var(--space-4)]">
          <h3 className="type-h6 w-full text-text-primary">{title}</h3>
          <p className="type-body-regular w-full text-text-body-primary">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
