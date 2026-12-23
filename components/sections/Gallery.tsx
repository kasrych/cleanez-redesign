import type { CSSProperties } from "react";
import Image from "next/image";

type GalleryPhoto = {
  src: string;
  alt: string;
};

type GalleryColumn = {
  id: string;
  direction: "up" | "down";
  duration: string;
  photos: readonly GalleryPhoto[];
};

const GALLERY_COLUMNS: readonly GalleryColumn[] = [
  {
    id: "col-1",
    direction: "up",
    duration: "40s",
    photos: [
      {
        src: "/images/gallery/gallery-1.webp",
        alt: "CleanEZ crew wiping down a bright modern kitchen",
      },
      {
        src: "/images/gallery/gallery-2.webp",
        alt: "CleanEZ cleaner vacuuming a living room sofa",
      },
      {
        src: "/images/gallery/gallery-3.webp",
        alt: "CleanEZ cleaner tidying a sunlit bedroom",
      },
      {
        src: "/images/gallery/gallery-4.webp",
        alt: "Spotless minimalist kitchen countertop and sink",
      },
      {
        src: "/images/gallery/gallery-5.webp",
        alt: "Freshly cleaned home living area with polished floors",
      },
    ],
  },
  {
    id: "col-2",
    direction: "down",
    duration: "44s",
    photos: [
      {
        src: "/images/gallery/gallery-6.webp",
        alt: "Bright sunlit living room with freshly styled seating",
      },
      {
        src: "/images/gallery/gallery-7.webp",
        alt: "CleanEZ team member dusting window blinds",
      },
      {
        src: "/images/gallery/gallery-8.webp",
        alt: "Organized kitchen shelving and spotless sink area",
      },
      {
        src: "/images/gallery/gallery-9.webp",
        alt: "CleanEZ crew detailing residential surfaces",
      },
      {
        src: "/images/gallery/gallery-10.webp",
        alt: "Freshly reset residential space with natural light",
      },
    ],
  },
  {
    id: "col-3",
    direction: "up",
    duration: "38s",
    photos: [
      {
        src: "/images/gallery/gallery-11.webp",
        alt: "CleanEZ cleaner fluffing sofa cushions in a condo",
      },
      {
        src: "/images/gallery/gallery-12.webp",
        alt: "Sparkling modern bathroom vanity and glass shower",
      },
      {
        src: "/images/gallery/gallery-13.webp",
        alt: "CleanEZ specialist polishing kitchen fixtures",
      },
      {
        src: "/images/gallery/gallery-14.webp",
        alt: "Tidy dining and living space after a CleanEZ visit",
      },
      {
        src: "/images/gallery/gallery-15.webp",
        alt: "CleanEZ team delivering a spotless home refresh",
      },
    ],
  },
];

function MarqueeHalfTrack({
  photos,
  isDuplicate = false,
}: {
  photos: readonly GalleryPhoto[];
  isDuplicate?: boolean;
}) {
  return (
    <div
      aria-hidden={isDuplicate || undefined}
      className="flex flex-col gap-[var(--space-8)] pb-[var(--space-8)]"
    >
      {photos.map((photo) => (
        <div
          key={`${isDuplicate ? "dup-" : ""}${photo.src}`}
          className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-8 bg-surface-primary"
        >
          <Image
            src={photo.src}
            alt={isDuplicate ? "" : photo.alt}
            fill
            sizes="(max-width: 767px) 33vw, 200px"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

export default function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-24 w-full bg-surface-secondary"
    >
      <div className="mx-auto flex w-full max-w-[1679px] flex-col items-center gap-[var(--space-24)] px-[var(--padding-horizontal)] py-[var(--padding-vertical)] md:gap-[var(--space-40)]">
        {/* Section Introduction */}
        <div className="flex w-full flex-col items-center gap-[var(--section-intro-gap)] text-center">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-[var(--space-8)] py-[var(--space-4)]">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-text-accent"
            />
            <span className="type-body-tiny font-bold tracking-wider uppercase text-text-accent">
              GALLERY
            </span>
          </div>

          {/* Heading & Subtitle */}
          <div className="flex w-full flex-col items-center gap-[var(--space-8)]">
            <h2
              id="gallery-heading"
              className="type-h1 text-center text-text-primary"
            >
              Fresher spaces start with{" "}
              <span className="whitespace-nowrap text-text-accent-on-primary">
                CleanEZ
              </span>
            </h2>
            <p className="type-body-regular max-w-[504px] text-center text-balance text-text-body-primary">
              Polished floors, streak-free glass, and tidy corners tell the real
              story. Take a glimpse into the spaces we care for every day.
            </p>
          </div>
        </div>

        {/* 3-Column Vertical Infinite Marquee Grid */}
        <div className="grid h-[400px] w-full max-w-[316px] grid-cols-3 gap-[var(--space-8)] overflow-hidden sm:max-w-[480px] md:h-[600px] md:max-w-[616px]">
          {GALLERY_COLUMNS.map((column) => {
            const isUp = column.direction === "up";
            return (
              <div
                key={column.id}
                className="group relative h-full w-full overflow-hidden"
              >
                <div
                  style={
                    {
                      "--marquee-duration": column.duration,
                    } as CSSProperties
                  }
                  className={`flex flex-col will-change-transform motion-reduce:animate-none md:group-hover:[animation-play-state:paused] ${
                    isUp ? "animate-marquee-up" : "animate-marquee-down"
                  }`}
                >
                  <MarqueeHalfTrack photos={column.photos} />
                  <MarqueeHalfTrack photos={column.photos} isDuplicate />
                </div>

                {/* Top White Fade Overlay (taller on upward-scrolling columns) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-10 select-none bg-gradient-to-b from-surface-secondary from-20% to-transparent ${
                    isUp
                      ? "h-[140px] md:h-[160px]"
                      : "h-[60px] md:h-[80px]"
                  }`}
                />

                {/* Bottom White Fade Overlay (taller on downward-scrolling column) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 select-none bg-gradient-to-b from-transparent to-surface-secondary to-80% ${
                    isUp
                      ? "h-[60px] md:h-[80px]"
                      : "h-[140px] md:h-[160px]"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
