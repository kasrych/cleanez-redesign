"use client";

import { useState } from "react";
import BookingIntroBanner from "@/components/booking/BookingIntroBanner";
import BookingProgress from "@/components/booking/BookingProgress";
import CleaningTypeSelector, {
  CLEANING_TYPE_CONFIG,
  type CleaningTier,
  type ServiceCategory,
} from "@/components/booking/CleaningTypeSelector";
import LiveQuoteSummary from "@/components/booking/LiveQuoteSummary";

const SAMPLE_BASE_RATE = 1500;

export default function BookingFormClient() {
  const [category, setCategory] = useState<ServiceCategory>("residential");
  const [selectedTier, setSelectedTier] = useState<CleaningTier>("standard");

  const handleCategoryChange = (nextCategory: ServiceCategory) => {
    setCategory(nextCategory);
    setSelectedTier("standard");
  };

  const upgradeTier = CLEANING_TYPE_CONFIG[category].tiers[1];
  const stepOneUpgrade =
    selectedTier === "upgrade"
      ? { label: upgradeTier.title, amount: upgradeTier.priceDelta }
      : null;

  const estimatedTotal = SAMPLE_BASE_RATE + (stepOneUpgrade?.amount ?? 0);
  const dueToday = Math.round(estimatedTotal * 0.5);
  const balanceAfterCleaning = estimatedTotal - dueToday;

  return (
    <section
      aria-label="Book a CleanEZ appointment"
      className="mx-auto flex w-full max-w-[1679px] flex-col gap-[var(--space-20)] px-0 pt-[var(--space-80)] pb-36 lg:gap-[var(--space-32)] lg:px-[var(--space-40)] lg:pt-[var(--space-88)] lg:pb-[var(--space-80)] xl:px-[var(--padding-horizontal)]"
    >
      {/* Child 1: Booking Introduction Banner */}
      <div className="w-full px-[var(--space-20)] lg:px-0">
        <BookingIntroBanner />
      </div>

      {/* Child 2: Combined [BookingProgress + (Form + LiveQuote)] Frame */}
      <div className="flex w-full flex-col gap-0">
        <div className="w-full px-[var(--space-20)] lg:px-0">
          <BookingProgress currentStep={1} />
        </div>

        {/* (Form + LiveQuote) Horizontal Frame */}
        <div className="flex w-full flex-col lg:flex-row lg:items-start lg:gap-[var(--space-16)]">
          {/* Left: Form Frame */}
          <div className="flex w-full min-w-0 flex-1 flex-col gap-[var(--space-16)] px-0 pt-[var(--space-20)] lg:pt-[var(--space-32)]">
            <CleaningTypeSelector
              category={category}
              selectedTier={selectedTier}
              onCategoryChange={handleCategoryChange}
              onTierChange={setSelectedTier}
            />
          </div>

          {/* Right: Sticky Live Quote Summary Frame */}
          <div className="lg:sticky lg:top-[var(--space-88)] lg:w-[380px] lg:shrink-0 lg:pt-[var(--space-32)] xl:w-[420px]">
            <LiveQuoteSummary
              mode="default"
              frequencyLabel="One-Time Clean"
              baseRate={SAMPLE_BASE_RATE}
              extraRoomsTotal={0}
              addOnsTotal={0}
              stepOneUpgrade={stepOneUpgrade}
              estimatedTotal={estimatedTotal}
              dueToday={dueToday}
              balanceAfterCleaning={balanceAfterCleaning}
              canGoBack={false}
              className="lg:static"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
