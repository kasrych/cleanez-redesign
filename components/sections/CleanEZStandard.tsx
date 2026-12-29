import Image from "next/image";
import { ArrowRight, Star } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";

const STARS = [0, 1, 2, 3, 4] as const;

export default function CleanEZStandard() {
  return (
    <section
      id="cleanez-standard"
      aria-labelledby="cleanez-standard-heading"
      className="scroll-mt-24 w-full bg-surface-primary-mint"
    >
      <div className="mx-auto w-full max-w-[1679px] px-[var(--padding-horizontal)] py-[var(--space-20)] md:py-[var(--padding-vertical)]">
        {/* Mobile/Tablet: stacked cards | Desktop: unified 2-column floating white card */}
        <div className="flex w-full flex-col gap-[var(--space-16)] lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-stretch lg:gap-0 lg:overflow-hidden lg:rounded-8 lg:bg-surface-secondary lg:shadow-sm">
          {/* Left Column: Copy, Guarantee Callout & CTAs */}
          <div className="flex flex-col justify-center gap-[var(--space-24)] rounded-8 bg-surface-secondary p-[var(--card-padding)] shadow-xs md:p-[var(--space-32)] lg:rounded-none lg:bg-transparent lg:p-[var(--space-48)] lg:shadow-none xl:p-14 2xl:p-[var(--space-64)]">
            <div className="flex w-full flex-col gap-[var(--space-20)] lg:gap-[var(--space-24)]">
              <h2
                id="cleanez-standard-heading"
                className="type-h2 md:type-h1 text-text-primary"
              >
                <span className="whitespace-nowrap">Thorough down</span>{" "}
                <span className="whitespace-nowrap">to the</span>{" "}
                <br className="hidden lg:block" />
                <span className="whitespace-nowrap text-text-accent-on-primary">
                  smallest detail
                </span>
              </h2>

              <p className="type-body-regular text-text-body-primary">
                Every booking follows our signature room-by-room checklist. From
                sanitized kitchen countertops and scrubbed bathroom fixtures to
                freshly vacuumed floors, our background-checked teams treat your
                space with the same care they give their own homes.
              </p>

              {/* 24-Hour Guarantee Callout */}
              <p className="type-body-regular border-l-[3px] border-icon-warning pl-[var(--space-16)] font-bold text-text-primary">
                If we ever miss a spot on the list, simply let us know within 24
                hours and we&rsquo;ll send a cleaner back to make it right for
                free.
              </p>

              {/* CTA Buttons */}
              <div className="flex w-full flex-col gap-[var(--space-12)] pt-[var(--space-4)] sm:flex-row sm:flex-wrap xl:grid xl:grid-cols-2">
                <Button
                  href="/book"
                  variant="primary"
                  size="lg"
                  className="w-full min-w-fit px-[var(--space-20)] whitespace-nowrap sm:w-auto sm:flex-1 lg:px-[var(--space-16)] xl:w-full xl:px-[var(--space-24)]"
                  rightIcon={
                    <ArrowRight
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  }
                >
                  Book With Confidence
                </Button>

                <Button
                  href="#services"
                  variant="tertiary"
                  size="lg"
                  className="w-full min-w-fit bg-surface-secondary px-[var(--space-20)] whitespace-nowrap sm:w-auto sm:flex-1 lg:px-[var(--space-16)] xl:w-full xl:px-[var(--space-24)]"
                >
                  See What&apos;s Included
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Photo + Floating 5-Star Promise Badge (overflow-visible so badge straddles seam cleanly) */}
          <div className="relative overflow-visible">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-8 bg-surface-brand shadow-xs sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:rounded-none lg:shadow-none">
              <Image
                src="/images/quality-promise.webp"
                alt="CleanEZ carpet extraction cleaning in progress"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Floating "5-star promise" Circular Badge */}
            <div
              aria-label="5-star promise"
              className="absolute top-3 left-3 z-10 flex size-[88px] translate-x-0 translate-y-0 flex-col items-center justify-center gap-[var(--space-2)] rounded-full border-2 border-border-brand-navy bg-surface-secondary text-center shadow-xs sm:top-4 sm:left-4 sm:size-24 lg:top-[32%] lg:left-0 lg:size-[104px] lg:-translate-x-[40%] lg:-translate-y-1/2 lg:gap-[var(--space-4)] xl:top-[42%] xl:size-[132px] xl:-translate-x-1/2 xl:-translate-y-1/2"
            >
              <span className="type-body-sm lg:type-body-md xl:type-body-lg font-bold italic leading-tight text-text-primary">
                5-star
                <br />
                promise
              </span>
              <span
                aria-hidden="true"
                className="flex items-center gap-px text-icon-warning lg:gap-[var(--space-2)]"
              >
                {STARS.map((star) => (
                  <Star
                    key={star}
                    weight="fill"
                    className="size-2.5 lg:size-3.5 xl:size-4"
                  />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
