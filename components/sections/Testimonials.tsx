import TestimonialFeedback from "@/components/ui/TestimonialFeedback";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 w-full bg-surface-secondary"
    >
      <div className="mx-auto flex w-full max-w-[1679px] flex-col gap-[var(--space-40)] px-[var(--padding-horizontal)] py-[var(--padding-vertical)] lg:gap-[var(--space-48)]">
        {/* Section Header */}
        <div className="flex w-full flex-col items-start gap-[var(--body-gap)] lg:flex-row lg:items-start lg:justify-between lg:gap-[var(--space-48)]">
          <h2
            id="testimonials-heading"
            className="type-h2 w-full max-w-[680px] text-text-primary"
          >
            <span className="text-text-accent-on-primary">
              Trusted by homeowners and businesses
            </span>{" "}
            across the metro
          </h2>

          <p className="type-body-regular w-full text-text-body-primary lg:max-w-[536px]">
            Real feedback from condo owners, families, and commercial managers
            who rely on CleanEZ to keep their spaces spotless.
          </p>
        </div>

        {/* Interactive Testimonials Carousel */}
        <TestimonialFeedback />
      </div>
    </section>
  );
}
