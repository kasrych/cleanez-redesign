import CornerCircles from "@/components/ui/CornerCircles";

export type AboutStatCardProps = {
  value: string;
  label: string;
  description: string;
  className?: string;
};

export default function AboutStatCard({
  value,
  label,
  description,
  className = "",
}: AboutStatCardProps) {
  return (
    <article
      className={`relative flex flex-col justify-between gap-[var(--space-48)] overflow-hidden rounded-12 bg-surface-brand p-[var(--space-24)] md:gap-[var(--space-64)] md:p-[var(--space-32)] ${className}`}
    >
      {/* Top-right layered concentric arcs (clipped by overflow-hidden) */}
      <CornerCircles
        variant="navy"
        className="absolute -top-44 -right-44 z-0 size-[380px] md:-top-48 md:-right-48 md:size-[440px]"
      />

      {/* Top Metric Block */}
      <div className="relative z-10 flex flex-col items-start gap-[var(--space-12)]">
        <p className="type-h0 text-text-accent-on-primary tabular-nums">
          {value}
        </p>
        <h3 className="type-body-lg font-bold text-text-on-primary">
          {label}
        </h3>
      </div>

      {/* Bottom Supporting Description */}
      <p className="type-body-regular relative z-10 text-text-secondary-on-primary">
        {description}
      </p>
    </article>
  );
}
