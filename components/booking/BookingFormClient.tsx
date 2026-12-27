"use client";

import { useState } from "react";
import BookingIntroBanner from "@/components/booking/BookingIntroBanner";
import BookingProgress, {
  type BookingStepNumber,
} from "@/components/booking/BookingProgress";
import BookingStepActions from "@/components/booking/BookingStepActions";
import CleaningTypeSelector, {
  CLEANING_TYPE_CONFIG,
  type CleaningTier,
  type ServiceCategory,
} from "@/components/booking/CleaningTypeSelector";
import DateSelectionSection from "@/components/booking/DateSelectionSection";
import ExtraDetailingSection, {
  EXTRA_DETAILING_OPTIONS,
  calculateAddOnsTotal,
} from "@/components/booking/ExtraDetailingSection";
import FrequencyOrFurnishingSection, {
  FURNISHING_STATE_OPTIONS,
  VISIT_FREQUENCY_OPTIONS,
  type FurnishingState,
  type VisitFrequency,
} from "@/components/booking/FrequencyOrFurnishingSection";
import LiveQuoteSummary from "@/components/booking/LiveQuoteSummary";
import SpaceDetailsSection, {
  SPACE_DETAILS_CONFIG,
  calculateStepTwoPricing,
  createInitialSpaceDetails,
  type SpaceDetailsState,
} from "@/components/booking/SpaceDetailsSection";

export default function BookingFormClient() {
  const [currentStep, setCurrentStep] = useState<BookingStepNumber>(1);
  const [category, setCategory] = useState<ServiceCategory>("residential");
  const [selectedTier, setSelectedTier] = useState<CleaningTier>("standard");
  const [spaceDetails, setSpaceDetails] = useState<SpaceDetailsState>(() =>
    createInitialSpaceDetails("residential")
  );
  const [visitFrequency, setVisitFrequency] =
    useState<VisitFrequency>("bi-weekly");
  const [furnishingState, setFurnishingState] =
    useState<FurnishingState>("bare");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleGoToStep = (step: BookingStepNumber) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    if (currentStep > 1) {
      handleGoToStep((currentStep - 1) as BookingStepNumber);
    }
  };

  const handleContinue = () => {
    if (currentStep === 1) {
      handleGoToStep(2);
    }
  };

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCategoryChange = (nextCategory: ServiceCategory) => {
    const prevWasCommercial = category === "commercial";
    const nextIsCommercial = nextCategory === "commercial";
    const validAddOnIds = new Set(
      EXTRA_DETAILING_OPTIONS[nextCategory].map((option) => option.id)
    );

    setCategory(nextCategory);
    setSelectedTier("standard");
    setSelectedAddOns((prev) => prev.filter((id) => validAddOnIds.has(id)));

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

  const isTurnover = category === "move-in-out";
  const selectedFurnishingOption =
    FURNISHING_STATE_OPTIONS.find((option) => option.id === furnishingState) ??
    FURNISHING_STATE_OPTIONS[0];
  const selectedFrequencyOption =
    VISIT_FREQUENCY_OPTIONS.find((option) => option.id === visitFrequency) ??
    VISIT_FREQUENCY_OPTIONS[0];

  const unitCondition =
    isTurnover && selectedFurnishingOption.priceDelta > 0
      ? {
          label: selectedFurnishingOption.title,
          amount: selectedFurnishingOption.priceDelta,
        }
      : null;

  const addOnsTotal = calculateAddOnsTotal(category, selectedAddOns);

  const subtotalBeforeDiscount =
    stepTwoPricing.baseRate +
    (stepOneUpgrade?.amount ?? 0) +
    stepTwoPricing.extraRoomsTotal +
    addOnsTotal +
    (unitCondition?.amount ?? 0);

  const discountRate = isTurnover ? 0 : selectedFrequencyOption.discountRate;
  const discountAmount = Math.round(subtotalBeforeDiscount * discountRate);
  const discount =
    discountRate > 0 && selectedFrequencyOption.discountLabel
      ? {
          label: selectedFrequencyOption.discountLabel,
          amount: discountAmount,
        }
      : null;

  const frequencyLabel = isTurnover
    ? "One-Time Clean"
    : selectedFrequencyOption.summaryLabel;

  const estimatedTotal = subtotalBeforeDiscount - discountAmount;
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
          <BookingProgress
            currentStep={currentStep}
            onStepClick={handleGoToStep}
          />
        </div>

        {/* (Form + LiveQuote) Horizontal Frame */}
        <div className="flex w-full flex-col lg:flex-row lg:items-start lg:gap-[var(--space-16)]">
          {/* Left: Form Frame */}
          <div className="flex w-full min-w-0 flex-1 flex-col gap-[var(--space-16)] px-0 pt-[var(--space-20)] lg:pt-[var(--space-32)]">
            {currentStep === 1 && (
              <>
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

                <FrequencyOrFurnishingSection
                  category={category}
                  visitFrequency={visitFrequency}
                  furnishingState={furnishingState}
                  onVisitFrequencyChange={setVisitFrequency}
                  onFurnishingStateChange={setFurnishingState}
                />

                <ExtraDetailingSection
                  category={category}
                  selectedIds={selectedAddOns}
                  onToggle={handleToggleAddOn}
                />

                <BookingStepActions
                  showBack={false}
                  continueLabel="Continue to Schedule Appointment"
                  onContinue={handleContinue}
                />
              </>
            )}

            {currentStep === 2 && (
              <>
                <DateSelectionSection
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                />

                <BookingStepActions
                  showBack
                  backLabel="Back"
                  continueLabel="Continue to Contact & Address"
                  onBack={handleBack}
                  onContinue={handleContinue}
                  continueDisabled={!selectedDate}
                />
              </>
            )}
          </div>

          {/* Right: Sticky Live Quote Summary Frame */}
          <div className="lg:sticky lg:top-[var(--space-24)] lg:mt-[var(--space-32)] lg:w-[380px] lg:shrink-0 lg:self-start xl:w-[420px]">
            <LiveQuoteSummary
              mode={stepTwoPricing.isCustomQuote ? "custom" : "default"}
              frequencyLabel={frequencyLabel}
              baseRate={stepTwoPricing.baseRate}
              extraRoomsTotal={stepTwoPricing.extraRoomsTotal}
              addOnsTotal={addOnsTotal}
              unitCondition={unitCondition}
              stepOneUpgrade={stepOneUpgrade}
              discount={discount}
              subtotalBeforeDiscount={
                discount ? subtotalBeforeDiscount : undefined
              }
              estimatedTotal={estimatedTotal}
              dueToday={dueToday}
              canGoBack={currentStep > 1}
              isContinueDisabled={currentStep === 2 && !selectedDate}
              onBack={handleBack}
              onContinue={handleContinue}
              className="lg:static"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
