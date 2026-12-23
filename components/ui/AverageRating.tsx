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
      className={`relative flex w-fit self-start flex-col items-start gap-[var(--space-16)] overflow-hidden rounded-8 bg-surface-primary-mint p-[var(--space-16)] shadow-xs md:p-[var(--space-20)] lg:self-auto lg:p-[var(--space-24)] ${className}`}
    >
      {/* Subtle decorative corner rings in the top-right corner */}
      <CornerCircles
        variant="accent"
        className="absolute -top-24 -right-24 z-0 size-[220px]"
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
      <div className="relative z-10 flex flex-col gap-[var(--space-4)]">
        <div className="flex items-center gap-[var(--space-4)] whitespace-nowrap">
          <Star
            size={20}
            weight="fill"
            aria-hidden="true"
            className="shrink-0 text-icon-warning"
          />
          <p className="type-body-regular whitespace-nowrap font-bold text-text-primary">
            4.9/5 average
          </p>
        </div>
        <p className="type-body-sm whitespace-nowrap text-text-body-primary">
          across 1,200+ spotless spaces
        </p>
      </div>
    </div>
  );
}
