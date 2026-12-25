import Image from "next/image";

export type BookingIntroBannerProps = {
  title?: string;
  subtitle?: string;
  className?: string;
};

const DEFAULT_TITLE = "Customize your clean and see your exact rate";
const DEFAULT_SUBTITLE =
  "Adjust your space details below for real-time pricing with all supplies included.";

export default function BookingIntroBanner({
  title = DEFAULT_TITLE,
  subtitle = DEFAULT_SUBTITLE,
  className = "",
}: BookingIntroBannerProps) {
  return (
    <div
      className={`relative flex h-auto w-full flex-col items-start justify-center overflow-hidden rounded-12 bg-surface-primary-hover px-[var(--space-20)] py-[var(--space-24)] text-left md:items-center md:px-[var(--space-32)] md:py-[var(--space-32)] md:text-center lg:h-[160px] lg:px-[var(--space-48)] lg:py-0 ${className}`}
    >
      {/* Sunlit wall background photo */}
      <Image
        src="/images/stats-bar-bg.webp"
        alt=""
        fill
        sizes="(max-width: 1679px) 100vw, 1679px"
        className="pointer-events-none select-none object-cover object-center"
        aria-hidden="true"
        priority
      />

      {/* Subtle flat surface scrim for crisp text legibility (no gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-surface-secondary/20 md:bg-surface-secondary/15"
      />

      {/* Banner Copy */}
      <div className="relative z-10 flex w-full flex-col items-start justify-center gap-[var(--space-4)] md:items-center md:gap-[var(--space-8)]">
        <h1 className="type-h6 lg:type-h4 xl:type-h3 text-text-primary lg:whitespace-nowrap">
          {title}
        </h1>
        <p className="type-body-sm lg:type-body-regular text-text-body-primary">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
