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
import SpaceDetailsSection, {
  SPACE_DETAILS_CONFIG,
  calculateStepTwoPricing,
  createInitialSpaceDetails,
  type SpaceDetailsState,
} from "@/components/booking/SpaceDetailsSection";

export default function BookingFormClient() {
  const [category, setCategory] = useState<ServiceCategory>("residential");
  const [selectedTier, setSelectedTier] = useState<CleaningTier>("standard");
  const [spaceDetails, setSpaceDetails] = useState<SpaceDetailsState>(() =>
    createInitialSpaceDetails("residential")
  );

  const handleCategoryChange = (nextCategory: ServiceCategory) => {
    const prevWasCommercial = category === "commercial";
    const nextIsCommercial = nextCategory === "commercial";

    setCategory(nextCategory);
    setSelectedTier("standard");

    if (prevWasCommercial !== nextIsCommercial) {
      const nextConfig = SPACE_DETAILS_CONFIG[nextCategory];
      setSpaceDetails((prev) => ({
        ...prev,
        propertyType: nextConfig.tabs[0].value,
        selectedExtraRoomIds: [],
        pets: nextCategory === "residential" ? prev.pets : 0,
        floorArea: nextConfig.floorArea.defaultValue,
      }));
    } else if (nextCategory !== "residential") {
      setSpaceDetails((prev) => ({
        ...prev,
        pets: 0,
      }));
    }
  };

  const upgradeTier = CLEANING_TYPE_CONFIG[category].tiers[1];
  const stepOneUpgrade =
    selectedTier === "upgrade"
      ? { label: upgradeTier.title, amount: upgradeTier.priceDelta }
      : null;

  const stepTwoPricing = calculateStepTwoPricing(
    category,
    selectedTier,
    spaceDetails
  );

  const estimatedTotal =
    stepTwoPricing.baseRate +
    (stepOneUpgrade?.amount ?? 0) +
    stepTwoPricing.extraRoomsTotal;
  const dueToday = stepTwoPricing.isCustomQuote
    ? 0
    : Math.round(estimatedTotal * 0.5);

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

            <SpaceDetailsSection
              category={category}
              value={spaceDetails}
              onChange={setSpaceDetails}
              recommendedAssignment={stepTwoPricing.recommendedAssignment}
            />
          </div>

          {/* Right: Sticky Live Quote Summary Frame */}
          <div className="lg:sticky lg:top-[var(--space-88)] lg:w-[380px] lg:shrink-0 lg:self-start lg:pt-[var(--space-32)] xl:w-[420px]">
            <LiveQuoteSummary
              mode={stepTwoPricing.isCustomQuote ? "custom" : "default"}
              frequencyLabel="One-Time Clean"
              baseRate={stepTwoPricing.baseRate}
              extraRoomsTotal={stepTwoPricing.extraRoomsTotal}
              addOnsTotal={0}
              stepOneUpgrade={stepOneUpgrade}
              estimatedTotal={estimatedTotal}
              dueToday={dueToday}
              canGoBack={false}
              className="lg:static"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
