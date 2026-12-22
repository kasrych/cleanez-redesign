import Image from "next/image";
import { Star } from "@phosphor-icons/react/dist/ssr";
import CornerCircles from "@/components/ui/CornerCircles";

const CLIENT_AVATARS = [
  { src: "/images/testimonials/camille-avatar.webp", alt: "Camille" },
  { src: "/images/testimonials/marco-avatar.webp", alt: "Marco" },
  { src: "/images/testimonials/patricia-avatar.webp", alt: "Patricia" },
  { src: "/images/testimonials/paolo-avatar.webp", alt: "Paolo" },
  { src: "/images/testimonials/bianca-avatar.webp", alt: "Bianca" },
] as const;

type AverageRatingProps = {
  className?: string;
};

export default function AverageRating({ className = "" }: AverageRatingProps) {
  return (
    <div
      className={`relative flex w-fit min-w-[263px] flex-col items-start gap-[var(--space-16)] overflow-hidden rounded-8 bg-surface-primary-mint p-[var(--card-padding)] shadow-[0_4px_12px_rgba(0,0,0,0.08)] ${className}`}
    >
      {/* Subtle decorative corner rings in the top-right corner */}
      <CornerCircles
        variant="light"
        className="absolute -top-60 -right-52 z-0 size-[360px]"
      />

      {/* 5 Overlapping Customer Avatars */}
      <div className="relative z-10 flex items-center -space-x-2">
        {CLIENT_AVATARS.map((avatar) => (
          <div
            key={avatar.alt}
            className="relative size-[var(--avatar-size)] shrink-0 overflow-hidden rounded-full ring-2 ring-surface-primary-mint"
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>

      {/* Rating Row & Verified-Cleans Caption */}
      <div className="relative z-10 flex w-full flex-col gap-[var(--space-4)]">
        <div className="flex items-center gap-[var(--space-4)]">
          <Star
            size={20}
            weight="fill"
            aria-hidden="true"
            className="shrink-0 text-icon-warning"
          />
          <p className="font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-primary">
            4.9/5 average
          </p>
        </div>
        <p className="font-body font-normal text-[length:var(--fs-body-sm)] leading-[var(--lh-body-sm)] text-text-body-primary">
          across 1,200+ spotless spaces
        </p>
      </div>
    </div>
  );
}
