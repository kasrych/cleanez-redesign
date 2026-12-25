"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, Chat } from "@phosphor-icons/react";
import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";

type FAQEntry = {
  id: string;
  question: string;
  answer: ReactNode;
};

const FAQ_ITEMS: readonly FAQEntry[] = [
  {
    id: "cleaning-supplies",
    question: "Do I need to provide cleaning supplies and equipment?",
    answer:
      "Not at all. Your CleanEZ team arrives fully equipped with vacuums, mops, microfiber cloths, and safe cleaning solutions. If you have a specific surface spray or preferred brand you’d like us to use in your space, just leave a quick note during booking and we’ll happily use yours.",
  },
  {
    id: "background-check",
    question: "How does CleanEZ verify and background-check cleaners?",
    answer:
      "Every cleaner on CleanEZ goes through a strict screening process before entering any home, office, or facility. We verify government IDs, require an active NBI clearance, conduct in-person interviews, and complete hands-on skills training to ensure safe, consistent service.",
  },
  {
    id: "reschedule-cancel",
    question: "What if I need to reschedule or cancel my booking?",
    answer:
      "Plans change, and we make it easy to adjust. You can reschedule or cancel your booking online free of charge up to 24 hours before your scheduled appointment. Changes made within 24 hours may incur a small fee to compensate your assigned cleaner for their reserved time.",
  },
  {
    id: "pets-safe",
    question: "Is CleanEZ safe for homes with pets?",
    answer:
      "Yes! Many of our clients are pet owners. We use non-toxic, pet-safe cleaning solutions that leave floors and surfaces fresh without harsh chemical residues. Simply mention your pets in the booking notes so your cleaner knows to take extra care around doors and gates.",
  },
  {
    id: "cashless-payment",
    question: "How does cashless payment work?",
    answer:
      "You can pay securely online via GCash, Maya, or debit and credit card. A 50% deposit locks in your crew and schedule at checkout, and the remaining 50% balance is collected only after your walkthrough, so there's no need to prepare exact cash on the day of your clean.",
  },
  {
    id: "price-calculation",
    question: "How is my cleaning price calculated?",
    answer:
      "Our real-time pricing calculator gives you an exact cost upfront based on your space type, floor area or number of rooms, and any specific add-ons you select (like inside-fridge or oven cleaning). You see the full breakdown before confirming your booking—with zero surprise charges afterward.",
  },
  {
    id: "reclean-guarantee",
    question: "What if I’m not completely satisfied with the clean?",
    answer: (
      <>
        Every booking is backed by our{" "}
        <strong className="font-bold text-text-primary">
          24-Hour Re-Clean Guarantee
        </strong>
        . If our team missed a spot, simply send us a message with a photo
        within 24 hours of your appointment, and we’ll send a cleaner back to
        re-clean the area for free.
      </>
    ),
  },
  {
    id: "stay-home",
    question:
      "Do I need to stay in my home or office while the cleaner is there?",
    answer:
      "It’s completely up to you. Many clients stay during their first booking and choose to leave keys with building reception or a smart lock for future sessions. Don’t forget to secure any condo gate passes or building work permits ahead of your scheduled slot!",
  },
  {
    id: "same-cleaner",
    question:
      "Can I request the same cleaner for regular weekly or bi-weekly visits?",
    answer:
      "Yes! Once you find a cleaner you love, you can set up a recurring schedule and request them as your preferred pro so they already know the layout and preferences of your space.",
  },
];

const INITIAL_VISIBLE_COUNT = 5;

function SupportCard() {
  return (
    <div className="flex w-full flex-col items-start gap-[var(--space-20)] rounded-8 bg-surface-primary-hover p-[var(--space-20)] lg:gap-[var(--space-24)] lg:p-[var(--space-24)]">
      <div className="flex w-full items-center gap-[var(--space-12)] lg:gap-[var(--space-16)]">
        <Image
          src="/icons/logo-head.svg"
          alt=""
          width={34}
          height={34}
          aria-hidden="true"
          className="size-[34px] shrink-0"
        />
        <h3 className="type-h6 min-w-0 flex-1 text-text-primary">
          Still have questions?
        </h3>
      </div>

      <p className="type-body-regular w-full text-text-body-primary">
        Chat with our friendly support team—we typically reply in under 15
        minutes.
      </p>

      <Button
        href="mailto:info.cleanez24@gmail.com"
        variant="primary"
        size="md"
        rightIcon={<Chat size={20} weight="regular" aria-hidden="true" />}
      >
        Chat With Us
      </Button>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll
    ? FAQ_ITEMS
    : FAQ_ITEMS.slice(0, INITIAL_VISIBLE_COUNT);

  const handleToggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleToggleShowAll = () => {
    setShowAll((prev) => {
      const next = !prev;
      if (!next && openIndex !== null && openIndex >= INITIAL_VISIBLE_COUNT) {
        setOpenIndex(null);
      }
      return next;
    });
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 w-full overflow-x-clip bg-surface-primary"
    >
      {/* Secondary anchor alias matching Navbar /#faqs */}
      <span id="faqs" className="scroll-mt-24 block h-0 w-0" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-[1679px] flex-col gap-[var(--space-24)] px-[var(--padding-horizontal)] py-[var(--padding-vertical)] lg:grid lg:grid-cols-[minmax(340px,448px)_1fr] lg:items-start lg:gap-[var(--space-40)] xl:gap-[var(--space-64)]">
        {/* Left Column: Heading, Subtitle & Desktop Sticky Support Card */}
        <div className="flex w-full flex-col items-start gap-[var(--space-40)] lg:sticky lg:top-28">
          <div className="flex w-full flex-col items-start gap-[var(--space-8)]">
            <h2 id="faq-heading" className="type-h2 w-full text-text-primary">
              Frequently asked{" "}
              <span className="text-text-accent-on-primary">questions</span>
            </h2>
            <p className="type-body-regular w-full text-text-body-primary">
              Everything you need to know about our pricing, background-checked
              cleaners, and how we keep your space spotless.
            </p>
          </div>

          <div className="hidden w-full lg:block">
            <SupportCard />
          </div>
        </div>

        {/* Right Column: Accordion List + See More / See Less Toggle */}
        <div className="flex w-full min-w-0 flex-col items-start gap-[var(--space-24)] lg:gap-[var(--space-40)]">
          <div className="flex w-full flex-col gap-[var(--space-8)]">
            {visibleItems.map((item, index) => (
              <AccordionItem
                key={item.id}
                id={`faq-${item.id}`}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggleItem(index)}
              />
            ))}
          </div>

          {FAQ_ITEMS.length > INITIAL_VISIBLE_COUNT && (
            <Button
              variant="tertiary"
              size="md"
              onClick={handleToggleShowAll}
              aria-expanded={showAll}
              rightIcon={
                showAll ? (
                  <ArrowUp size={20} weight="regular" aria-hidden="true" />
                ) : (
                  <ArrowDown size={20} weight="regular" aria-hidden="true" />
                )
              }
            >
              {showAll ? "See Less FAQs" : "See More FAQs"}
            </Button>
          )}
        </div>

        {/* Mobile / Tablet Support Card (stacked at bottom below accordion) */}
        <div className="w-full lg:hidden">
          <SupportCard />
        </div>
      </div>
    </section>
  );
}
