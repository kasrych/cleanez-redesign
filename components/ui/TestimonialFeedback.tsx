"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "@phosphor-icons/react";
import IconButton from "@/components/ui/IconButton";

export type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  service: string;
  rating: string;
  quote: string;
  avatar: string;
  roomPhotos: readonly [
    { src: string; alt: string },
    { src: string; alt: string },
  ];
};

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "camille-reyes",
    name: "Camille Reyes",
    role: "Homeowner, Quezon City",
    service: "Residential Deep Clean",
    rating: "5.0",
    quote:
      "CleanEZ handled a full deep clean of our three-bedroom home in Quezon City with incredible attention to detail. Every room felt fresh, organized, and genuinely spotless. Booking online took two minutes, and the team brought all their own equipment without disrupting our workday.",
    avatar: "/images/testimonials/camille-avatar.webp",
    roomPhotos: [
      {
        src: "/images/testimonials/camille-1.webp",
        alt: "Freshly cleaned master bathroom and bedroom suite in Quezon City",
      },
      {
        src: "/images/testimonials/camille-2.webp",
        alt: "Spotless bedroom with neatly arranged bedding after deep clean",
      },
    ],
  },
  {
    id: "marco-villanueva",
    name: "Marco Villanueva",
    role: "Property Owner, Makati City",
    service: "Move-In / Move-Out Cleaning",
    rating: "5.0",
    quote:
      "We booked CleanEZ after a minor condo renovation before turning the unit over to new tenants. Fine dust was everywhere, from inside the cabinets to the window tracks. Their three-person crew cleared every corner in four hours so we could hand over the keys on time.",
    avatar: "/images/testimonials/marco-avatar.webp",
    roomPhotos: [
      {
        src: "/images/testimonials/marco-1.webp",
        alt: "Post-renovation Makati condo room cleared of fine dust",
      },
      {
        src: "/images/testimonials/marco-2.webp",
        alt: "Move-in ready living area with polished hardwood floors",
      },
    ],
  },
  {
    id: "patricia-lim",
    name: "Patricia Lim",
    role: "Operations Manager, Pasig",
    service: "Commercial Cleaning",
    rating: "5.0",
    quote:
      "Finding a reliable cleaning team for both our main office and storage warehouse used to be a constant struggle. CleanEZ comes in every Saturday after hours, follows our exact checklist, and leaves the entire facility ready for Monday morning.",
    avatar: "/images/testimonials/patricia-avatar.webp",
    roomPhotos: [
      {
        src: "/images/testimonials/patricia-1.webp",
        alt: "Sanitized modern office workstations in Pasig",
      },
      {
        src: "/images/testimonials/patricia-2.webp",
        alt: "Clean commercial office space prepared for Monday morning",
      },
    ],
  },
  {
    id: "paolo-mendoza",
    name: "Paolo Mendoza",
    role: "Condo Resident, BGC",
    service: "Residential Cleaning",
    rating: "5.0",
    quote:
      "With two shedding dogs and a busy work schedule, keeping our condo hair-free used to eat up my entire Sunday. We switched to CleanEZ for bi-weekly upkeep three months ago and never looked back. They use pet-safe solutions, vacuum every sofa cushion thoroughly, and leave the place smelling fresh without harsh chemical scents.",
    avatar: "/images/testimonials/paolo-avatar.webp",
    roomPhotos: [
      {
        src: "/images/testimonials/paolo-1.webp",
        alt: "Pet-friendly BGC loft living room with vacuumed sofa",
      },
      {
        src: "/images/testimonials/paolo-2.webp",
        alt: "Freshly cleaned condo lounge and dining area in BGC",
      },
    ],
  },
  {
    id: "bianca-soriano",
    name: "Bianca Soriano",
    role: "Retail Store Owner, Manila",
    service: "Commercial Cleaning",
    rating: "5.0",
    quote:
      "First impressions matter in retail, so smudge-free glass and spotless floors are non-negotiable for our showroom. CleanEZ sends a dedicated team after store hours twice a week. Seeing our exact rate upfront made budgeting simple for our finance team, and our staff walks into a pristine store every opening shift.",
    avatar: "/images/testimonials/bianca-avatar.webp",
    roomPhotos: [
      {
        src: "/images/testimonials/bianca-1.webp",
        alt: "Pristine retail showroom interior with polished floors in Manila",
      },
      {
        src: "/images/testimonials/bianca-2.webp",
        alt: "Smudge-free retail display glass and spotless showroom counters",
      },
    ],
  },
];

const STARS = [0, 1, 2, 3, 4] as const;

type TestimonialFeedbackProps = {
  className?: string;
};

export default function TestimonialFeedback({
  className = "",
}: TestimonialFeedbackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const progressPercent = ((activeIndex + 1) / total) * 100;
  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`flex w-full flex-col gap-[var(--space-40)] rounded-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-border-brand-navy lg:gap-[var(--space-48)] ${className}`}
    >
      {/* Featured Client Feedback */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex w-full flex-col items-start justify-center gap-[var(--space-20)] lg:flex-row lg:items-center lg:gap-[var(--space-40)]"
      >
        {/* Left: 2 Room Photos Side-by-Side */}
        <div className="grid w-[248px] shrink-0 grid-cols-2 gap-[var(--space-8)] sm:w-[328px] lg:w-[360px] lg:gap-[var(--space-16)] xl:w-[448px]">
          {active.roomPhotos.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-square w-full overflow-hidden rounded-8 bg-surface-primary lg:aspect-auto lg:h-[200px] xl:h-[240px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 639px) 120px, (max-width: 1023px) 160px, 216px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Middle: Stars + Service Pill + Quote */}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-[var(--space-20)]">
          {/* Rating + Service Pill */}
          <div className="flex w-full flex-col items-start gap-[var(--space-8)] xl:flex-row xl:items-center xl:gap-[var(--space-12)]">
            <div className="flex shrink-0 items-center gap-[var(--space-8)]">
              <div
                aria-label={`${active.rating} out of 5 stars`}
                className="flex items-center gap-[var(--space-4)] text-icon-warning"
              >
                {STARS.map((star) => (
                  <Star
                    key={star}
                    size={20}
                    weight="fill"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="type-body-regular whitespace-nowrap font-bold text-text-primary">
                {active.rating}
              </span>
            </div>

            <span className="type-body-tiny inline-flex h-6 shrink-0 items-center justify-center rounded-4 bg-surface-primary-hover px-[var(--space-8)] font-medium whitespace-nowrap text-text-body-primary">
              {active.service}
            </span>
          </div>

          {/* Quote Copy (stable min-height prevents nav bar jumping across slides) */}
          <blockquote className="type-body-lg min-h-[196px] w-full text-text-primary sm:min-h-[140px] lg:type-body-regular lg:min-h-[160px] xl:type-body-lg xl:min-h-[180px]">
            &ldquo;{active.quote}&rdquo;
          </blockquote>
        </div>

        {/* Right (Desktop) / Author Row (Mobile & Tablet): Client Portrait + Details */}
        <div className="flex w-full shrink-0 items-center gap-[var(--space-12)] lg:w-[180px] lg:flex-col lg:items-start">
          <div className="relative h-[48px] w-[43px] shrink-0 overflow-hidden rounded-8 bg-surface-primary lg:h-[200px] lg:w-[180px]">
            <Image
              src={active.avatar}
              alt={active.name}
              fill
              sizes="(max-width: 1023px) 48px, 180px"
              className="object-cover object-top"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-start gap-[var(--space-4)] lg:w-full lg:flex-none">
            <p className="type-body-regular w-full font-bold text-text-primary">
              {active.name}
            </p>
            <p className="type-body-sm w-full text-text-body-secondary">
              {active.role}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Progress Bar & Navigation Controls */}
      <div className="flex w-full items-center justify-between gap-[var(--space-24)] lg:gap-[var(--space-80)]">
        {/* Slide Counter + Progress Track */}
        <div className="flex min-w-0 flex-1 items-center gap-[var(--space-16)]">
          <span className="type-body-sm shrink-0 font-bold whitespace-nowrap text-text-body-secondary tabular-nums">
            {formattedIndex} / {formattedTotal}
          </span>

          <div
            aria-hidden="true"
            className="hidden h-[3px] min-w-0 flex-1 overflow-hidden bg-border-primary lg:block"
          >
            <div
              className="h-full bg-button-primary transition-[width] duration-300 ease-out motion-reduce:transition-none"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Prev / Next Controls */}
        <div className="flex shrink-0 items-center gap-[var(--space-8)] lg:gap-[var(--space-16)]">
          <IconButton
            variant="on-primary"
            size="lg"
            aria-label="Previous testimonial"
            onClick={handlePrev}
          >
            <ArrowLeft weight="regular" aria-hidden="true" />
          </IconButton>

          <IconButton
            variant="primary"
            size="lg"
            aria-label="Next testimonial"
            onClick={handleNext}
          >
            <ArrowRight weight="regular" aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
