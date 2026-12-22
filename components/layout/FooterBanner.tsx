import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import CornerCircles from "@/components/ui/CornerCircles";

export default function FooterBanner() {
  return (
    <div className="relative w-full">
      {/* Upper page-surface backdrop so the card overlaps the top edge of the dark footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-surface-primary"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1679px] px-[var(--padding-horizontal)]">
        <div className="relative mx-auto flex w-full max-w-[1120px] flex-col overflow-hidden rounded-8 bg-surface-accent shadow-[0_4px_8px_rgba(0,0,0,0.2)] md:h-[280px] md:flex-row md:items-stretch lg:h-[320px] xl:h-[360px]">
          {/* Decorative Corner Circles on the outer card */}
          <CornerCircles
            variant="mint"
            className="hidden md:block md:absolute md:left-2 md:top-1/2 md:z-0 md:size-[420px] md:-translate-y-1/2 lg:size-[580px]"
          />
          <CornerCircles
            variant="mint"
            className="absolute -top-44 -right-44 z-0 size-[320px] lg:-top-72 lg:-right-64 lg:size-[560px]"
          />
          <CornerCircles
            variant="mint"
            className="absolute -bottom-52 left-1/2 z-0 size-[320px] -translate-x-1/2 md:left-auto md:translate-x-0 md:-right-24 lg:-bottom-80 lg:-right-28 lg:size-[560px]"
          />

          {/* Tablet & Desktop (md+): Single left flex child locking room-bg seam (80%) to cleaners' own width */}
          <div className="relative hidden md:block md:h-full md:w-fit md:shrink-0">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[80%] overflow-hidden">
              <Image
                src="/images/banner-room-bg.webp"
                alt=""
                fill
                sizes="(max-width: 1023px) 300px, 360px"
                className="object-cover"
              />
            </div>
            <Image
              src="/images/footer-cta-cleaners.webp"
              alt="CleanEZ professional cleaners ready to help"
              width={848}
              height={704}
              sizes="(max-width: 1023px) 340px, 440px"
              className="pointer-events-none relative z-10 block h-full w-auto max-w-none"
            />
          </div>

          {/* Copy + CTA (top on mobile; flex-1 beside cleaners on md+) */}
          <div className="relative z-10 flex w-full flex-col items-start justify-center gap-[var(--space-20)] p-[var(--space-20)] md:flex-1 md:gap-[var(--space-16)] md:px-[var(--space-24)] md:py-[var(--space-20)] lg:gap-[var(--space-24)] lg:px-[var(--space-32)] lg:py-[var(--space-32)] xl:px-[var(--space-48)] xl:py-[var(--space-48)]">
            <div className="flex w-full flex-col gap-[var(--space-12)] lg:gap-[var(--space-16)]">
              <h2 className="font-heading font-normal text-[length:var(--fs-h2)] leading-[var(--lh-h2)] text-text-primary md:text-[length:var(--fs-h3)] md:leading-[var(--lh-h3)] xl:text-[length:var(--fs-h2)] xl:leading-[var(--lh-h2)]">
                Join thousands of happy clients and book today.
              </h2>
              <p className="font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-body-primary">
                See your exact rate in under 60 seconds, pick a time slot that
                fits your schedule, and let our equipped local team handle the
                work.
              </p>
            </div>

            <Link
              href="/book"
              className="inline-flex h-12 min-h-12 shrink-0 items-center justify-center gap-[var(--space-8)] whitespace-nowrap rounded-4 bg-button-primary px-[var(--space-24)] font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-on-primary transition-colors duration-200 hover:bg-button-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
            >
              <span>Book a Clean Today</span>
              <ArrowRight size={20} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile (< md): Centered cleaners across the full 320px–767px range */}
          <div className="relative z-10 flex h-[220px] w-full shrink-0 items-end justify-center overflow-hidden sm:h-[260px] md:hidden">
            <Image
              src="/images/banner-room-bg.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <Image
              src="/images/footer-cta-cleaners.webp"
              alt="CleanEZ professional cleaners ready to help"
              width={848}
              height={704}
              sizes="(max-width: 639px) 270px, 320px"
              className="pointer-events-none relative z-10 mx-auto block h-full w-auto max-w-none -translate-x-[3%] object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
