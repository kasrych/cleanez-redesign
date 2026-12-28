"use client";

import { useEffect, useState } from "react";
import AddressSection, {
  INITIAL_ADDRESS_DETAILS,
  isAddressDetailsValid,
  validateAddressField,
  type AddressDetailsState,
} from "@/components/booking/AddressSection";
import BookingConfirmationState from "@/components/booking/BookingConfirmationState";
import BookingIntroBanner from "@/components/booking/BookingIntroBanner";
import BookingProcessingState from "@/components/booking/BookingProcessingState";
import BookingProgress, {
  type BookingStepNumber,
} from "@/components/booking/BookingProgress";
import BookingStepActions from "@/components/booking/BookingStepActions";
import CleaningTypeSelector, {
  CLEANING_TYPE_CONFIG,
  type CleaningTier,
  type ServiceCategory,
} from "@/components/booking/CleaningTypeSelector";
import ContactDetailsSection, {
  INITIAL_CONTACT_DETAILS,
  isContactDetailsValid,
  validateContactField,
  type ContactDetailsState,
} from "@/components/booking/ContactDetailsSection";
import DateSelectionSection from "@/components/booking/DateSelectionSection";
import ExtraDetailingSection, {
  calculateAddOnsTotal,
} from "@/components/booking/ExtraDetailingSection";
import FrequencyOrFurnishingSection, {
  FURNISHING_STATE_OPTIONS,
  VISIT_FREQUENCY_OPTIONS,
  type FurnishingState,
  type VisitFrequency,
} from "@/components/booking/FrequencyOrFurnishingSection";
import LiveQuoteSummary from "@/components/booking/LiveQuoteSummary";
import PaymentOrQuoteSection, {
  type PaymentMethod,
  type QuoteDeliveryChannel,
} from "@/components/booking/PaymentOrQuoteSection";
import PropertyAccessSection, {
  INITIAL_PROPERTY_ACCESS,
  isPropertyAccessValid,
  type PropertyAccessState,
} from "@/components/booking/PropertyAccessSection";
import ReviewBookingSection from "@/components/booking/ReviewBookingSection";
import SpaceDetailsSection, {
  calculateStepTwoPricing,
  createInitialSpaceDetails,
  type SpaceDetailsState,
} from "@/components/booking/SpaceDetailsSection";
import TermsAgreementCheckbox from "@/components/booking/TermsAgreementCheckbox";
import TimeSlotSection from "@/components/booking/TimeSlotSection";

type BookingStatus = "editing" | "processing" | "confirmed";

function generateBookingReference(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `CEZ-${yy}${mm}-${suffix}`;
}

export default function BookingFormClient() {
  const [bookingStatus, setBookingStatus] = useState<BookingStatus>("editing");
  const [bookingReference, setBookingReference] = useState("");
  const [currentStep, setCurrentStep] = useState<BookingStepNumber>(1);
  const [category, setCategory] = useState<ServiceCategory | null>(null);
  const [selectedTier, setSelectedTier] = useState<CleaningTier | null>(null);
  const [spaceDetails, setSpaceDetails] = useState<SpaceDetailsState>(() =>
    createInitialSpaceDetails("residential")
  );
  const [visitFrequency, setVisitFrequency] =
    useState<VisitFrequency>("bi-weekly");
  const [furnishingState, setFurnishingState] =
    useState<FurnishingState>("bare");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [showStepTwoErrors, setShowStepTwoErrors] = useState(false);
  const [contactDetails, setContactDetails] = useState<ContactDetailsState>(
    INITIAL_CONTACT_DETAILS
  );
  const [addressDetails, setAddressDetails] = useState<AddressDetailsState>(
    INITIAL_ADDRESS_DETAILS
  );
  const [propertyAccess, setPropertyAccess] = useState<PropertyAccessState>(
    INITIAL_PROPERTY_ACCESS
  );
  const [showStepThreeErrors, setShowStepThreeErrors] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    null
  );
  const [quoteDeliveryChannel, setQuoteDeliveryChannel] =
    useState<QuoteDeliveryChannel | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showStepFourErrors, setShowStepFourErrors] = useState(false);

  const handleSelectPaymentMethod = (method: PaymentMethod) => {
    setPaymentMethod(method);
    if (agreedToTerms) setShowStepFourErrors(false);
  };

  const handleSelectQuoteChannel = (channel: QuoteDeliveryChannel) => {
    setQuoteDeliveryChannel(channel);
    if (agreedToTerms) setShowStepFourErrors(false);
  };

  const handleToggleTerms = (checked: boolean) => {
    setAgreedToTerms(checked);
    if (checked && (isCustomQuote ? Boolean(quoteDeliveryChannel) : Boolean(paymentMethod))) {
      setShowStepFourErrors(false);
    }
  };

  const handleSelectDate = (nextDate: Date) => {
    setSelectedDate(nextDate);
    setSelectedTimeSlot(null);
    setShowStepTwoErrors(false);
  };

  const handleSelectTimeSlot = (slot: string) => {
    setSelectedTimeSlot(slot);
    setShowStepTwoErrors(false);
  };

  const handleGoToStep = (step: BookingStepNumber) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    if (currentStep > 1) {
      handleGoToStep((currentStep - 1) as BookingStepNumber);
    }
  };

  const isForm3Valid =
    isContactDetailsValid(contactDetails) &&
    isAddressDetailsValid(addressDetails) &&
    isPropertyAccessValid(propertyAccess);

  const scrollAndFocusElement = (elementId: string) => {
    const target = document.getElementById(elementId);
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "center" });

    window.setTimeout(() => {
      const isDirectlyFocusable =
        (target.tagName === "INPUT" ||
          target.tagName === "BUTTON" ||
          target.tagName === "TEXTAREA") &&
        !target.hasAttribute("disabled");

      const focusTarget = isDirectlyFocusable
        ? target
        : target.querySelector<HTMLElement>(
            "input:not(:disabled), button:not(:disabled), textarea:not(:disabled)"
          );

      focusTarget?.focus({ preventScroll: true });
    }, 300);
  };

  const handleForm2DisabledContinue = () => {
    setShowStepTwoErrors(true);
    if (!selectedDate) {
      scrollAndFocusElement("section-date-selection");
    } else if (!selectedTimeSlot) {
      scrollAndFocusElement("section-time-slot");
    }
  };

  const handleForm3DisabledContinue = () => {
    setShowStepThreeErrors(true);

    const firstInvalidId = validateContactField(
      "fullName",
      contactDetails.fullName
    )
      ? "field-fullName"
      : validateContactField("email", contactDetails.email)
        ? "field-email"
        : validateContactField("mobileNumber", contactDetails.mobileNumber)
          ? "field-mobileNumber"
          : validateAddressField("provinceCode", addressDetails)
            ? "field-province"
            : validateAddressField("cityCode", addressDetails)
              ? "field-city"
              : validateAddressField("barangayCode", addressDetails)
                ? "field-barangay"
                : validateAddressField("street", addressDetails)
                  ? "field-street"
                  : validateAddressField("unitFloor", addressDetails)
                    ? "field-unitFloor"
                    : !isPropertyAccessValid(propertyAccess)
                      ? "field-accessMethod"
                      : null;

    if (firstInvalidId) {
      scrollAndFocusElement(firstInvalidId);
    }
  };

  const handleForm4DisabledContinue = () => {
    setShowStepFourErrors(true);
    if (!hasStepFourSelection) {
      scrollAndFocusElement("field-paymentOrQuote");
    } else if (!agreedToTerms) {
      scrollAndFocusElement("field-termsAgreement");
    }
  };

  useEffect(() => {
    if (bookingStatus !== "processing") return;

    const timerId = window.setTimeout(() => {
      setBookingStatus("confirmed");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 2400);

    return () => window.clearTimeout(timerId);
  }, [bookingStatus]);

  const handleBookAnother = () => {
    setBookingStatus("editing");
    setBookingReference("");
    setCurrentStep(1);
    setCategory(null);
    setSelectedTier(null);
    setSpaceDetails(createInitialSpaceDetails("residential"));
    setVisitFrequency("bi-weekly");
    setFurnishingState("bare");
    setSelectedAddOns([]);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    setShowStepTwoErrors(false);
    setContactDetails(INITIAL_CONTACT_DETAILS);
    setAddressDetails(INITIAL_ADDRESS_DETAILS);
    setPropertyAccess(INITIAL_PROPERTY_ACCESS);
    setShowStepThreeErrors(false);
    setPaymentMethod(null);
    setQuoteDeliveryChannel(null);
    setAgreedToTerms(false);
    setShowStepFourErrors(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContinue = () => {
    if (currentStep === 1) {
      handleGoToStep(2);
    } else if (currentStep === 2 && selectedDate && selectedTimeSlot) {
      setShowStepTwoErrors(false);
      handleGoToStep(3);
    } else if (currentStep === 3) {
      if (!isForm3Valid) {
        handleForm3DisabledContinue();
      } else {
        setShowStepThreeErrors(false);
        handleGoToStep(4);
      }
    } else if (currentStep === 4) {
      if (!isForm4Valid) {
        handleForm4DisabledContinue();
      } else {
        setShowStepFourErrors(false);
        setBookingReference(generateBookingReference());
        setBookingStatus("processing");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCategoryChange = (nextCategory: ServiceCategory) => {
    if (nextCategory === category) return;

    setCategory(nextCategory);
    setSelectedTier(null);
    setSpaceDetails(createInitialSpaceDetails(nextCategory));
    setSelectedAddOns([]);
    setVisitFrequency("bi-weekly");
    setFurnishingState("bare");
  };

  const hasStepOnePackage = category !== null && selectedTier !== null;
  const hasStepTwoProperty =
    hasStepOnePackage && spaceDetails.propertyType !== null;

  const isTurnover = category === "move-in-out";

  const stepOneUpgrade =
    category !== null && selectedTier === "upgrade"
      ? {
          label: CLEANING_TYPE_CONFIG[category].tiers[1].title,
          amount: CLEANING_TYPE_CONFIG[category].tiers[1].priceDelta,
        }
      : null;

  const stepTwoPricing =
    category !== null && selectedTier !== null
      ? calculateStepTwoPricing(category, selectedTier, spaceDetails)
      : null;

  const selectedFurnishingOption =
    FURNISHING_STATE_OPTIONS.find((option) => option.id === furnishingState) ??
    FURNISHING_STATE_OPTIONS[0];
  const selectedFrequencyOption =
    VISIT_FREQUENCY_OPTIONS.find((option) => option.id === visitFrequency) ??
    VISIT_FREQUENCY_OPTIONS[0];

  const unitCondition =
    hasStepTwoProperty && isTurnover && selectedFurnishingOption.priceDelta > 0
      ? {
          label: selectedFurnishingOption.title,
          amount: selectedFurnishingOption.priceDelta,
        }
      : null;

  const addOnsTotal =
    hasStepTwoProperty && category !== null
      ? calculateAddOnsTotal(category, selectedAddOns)
      : 0;

  const baseRate = stepTwoPricing?.baseRate ?? 0;
  const extraRoomsTotal = hasStepTwoProperty
    ? (stepTwoPricing?.extraRoomsTotal ?? 0)
    : 0;

  const subtotalBeforeDiscount =
    baseRate +
    (stepOneUpgrade?.amount ?? 0) +
    extraRoomsTotal +
    addOnsTotal +
    (unitCondition?.amount ?? 0);

  const discountRate =
    hasStepTwoProperty && !isTurnover
      ? selectedFrequencyOption.discountRate
      : 0;
  const discountAmount = Math.round(subtotalBeforeDiscount * discountRate);
  const discount =
    discountRate > 0 && selectedFrequencyOption.discountLabel
      ? {
          label: selectedFrequencyOption.discountLabel,
          amount: discountAmount,
        }
      : null;

  const frequencyLabel = !hasStepTwoProperty
    ? "Base Estimate"
    : isTurnover
      ? "One-Time Clean"
      : selectedFrequencyOption.summaryLabel;

  const isCustomQuote = Boolean(
    hasStepTwoProperty && stepTwoPricing?.isCustomQuote
  );
  const hasStepFourSelection = isCustomQuote
    ? Boolean(quoteDeliveryChannel)
    : Boolean(paymentMethod);
  const isForm4Valid = hasStepFourSelection && agreedToTerms;
  const estimatedTotal = subtotalBeforeDiscount - discountAmount;
  const dueToday =
    !hasStepOnePackage || isCustomQuote ? 0 : Math.round(estimatedTotal * 0.5);

  const quoteMode = !hasStepOnePackage
    ? "empty"
    : isCustomQuote
      ? "custom"
      : "default";

  if (bookingStatus === "processing") {
    return (
      <section
        aria-label="Processing your CleanEZ booking"
        className="mx-auto flex w-full max-w-[1679px] flex-col items-center justify-center px-0 pt-[var(--space-96)] pb-[var(--space-80)] lg:px-[var(--space-40)] lg:pt-[var(--space-120)] xl:px-[var(--padding-horizontal)]"
      >
        <BookingProcessingState
          isCustomQuote={isCustomQuote}
          paymentMethod={paymentMethod}
        />
      </section>
    );
  }

  if (bookingStatus === "confirmed" && category !== null && selectedTier !== null) {
    return (
      <section
        aria-label="CleanEZ booking confirmation"
        className="mx-auto flex w-full max-w-[1679px] flex-col px-0 pt-[var(--space-96)] pb-[var(--space-80)] lg:px-[var(--space-40)] lg:pt-[var(--space-120)] xl:px-[var(--padding-horizontal)]"
      >
        <BookingConfirmationState
          isCustomQuote={isCustomQuote}
          bookingReference={bookingReference}
          category={category}
          selectedTier={selectedTier}
          spaceDetails={spaceDetails}
          visitFrequency={visitFrequency}
          furnishingState={furnishingState}
          recommendedAssignment={stepTwoPricing?.recommendedAssignment ?? ""}
          selectedDate={selectedDate}
          selectedTimeSlot={selectedTimeSlot}
          contactDetails={contactDetails}
          addressDetails={addressDetails}
          propertyAccess={propertyAccess}
          paymentMethod={paymentMethod}
          quoteDeliveryChannel={quoteDeliveryChannel}
          estimatedTotal={estimatedTotal}
          dueToday={dueToday}
          onBookAnother={handleBookAnother}
        />
      </section>
    );
  }

  return (
    <section
      aria-label="Book a CleanEZ appointment"
      className="mx-auto flex w-full max-w-[1679px] flex-col gap-[var(--space-20)] px-0 pt-[var(--space-80)] pb-40 lg:gap-[var(--space-32)] lg:px-[var(--space-40)] lg:pt-[var(--space-88)] lg:pb-[var(--space-80)] xl:px-[var(--padding-horizontal)]"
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

                {hasStepOnePackage && category !== null && stepTwoPricing && (
                  <SpaceDetailsSection
                    category={category}
                    value={spaceDetails}
                    onChange={setSpaceDetails}
                    recommendedAssignment={stepTwoPricing.recommendedAssignment}
                    className="animate-booking-reveal"
                  />
                )}

                {hasStepTwoProperty && category !== null && (
                  <div className="animate-booking-reveal flex w-full flex-col gap-[var(--space-16)]">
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
                  </div>
                )}
              </>
            )}

            {currentStep === 2 && (
              <>
                <div id="section-date-selection" className="scroll-mt-28">
                  <DateSelectionSection
                    selectedDate={selectedDate}
                    onSelectDate={handleSelectDate}
                    showError={showStepTwoErrors}
                  />
                </div>

                {selectedDate !== null && (
                  <div id="section-time-slot" className="scroll-mt-28">
                    <TimeSlotSection
                      selectedDate={selectedDate}
                      selectedTimeSlot={selectedTimeSlot}
                      onSelectTimeSlot={handleSelectTimeSlot}
                      recommendedAssignment={
                        stepTwoPricing?.recommendedAssignment ?? ""
                      }
                      showError={showStepTwoErrors}
                      className="animate-booking-reveal"
                    />
                  </div>
                )}

                <BookingStepActions
                  showBack
                  continueLabel="Continue to Contact & Address"
                  onBack={handleBack}
                  onContinue={handleContinue}
                  onDisabledContinue={handleForm2DisabledContinue}
                  continueDisabled={!selectedDate || !selectedTimeSlot}
                />
              </>
            )}

            {currentStep === 3 && (
              <>
                <ContactDetailsSection
                  value={contactDetails}
                  onChange={setContactDetails}
                  showAllErrors={showStepThreeErrors}
                  className="animate-booking-reveal"
                />

                <AddressSection
                  value={addressDetails}
                  onChange={setAddressDetails}
                  showAllErrors={showStepThreeErrors}
                  className="animate-booking-reveal"
                />

                <PropertyAccessSection
                  value={propertyAccess}
                  onChange={setPropertyAccess}
                  showError={showStepThreeErrors}
                  className="animate-booking-reveal"
                />

                <BookingStepActions
                  showBack
                  continueLabel="Continue to Summary & Deposit"
                  onBack={handleBack}
                  onContinue={handleContinue}
                  onDisabledContinue={handleForm3DisabledContinue}
                  continueDisabled={!isForm3Valid}
                />
              </>
            )}

            {currentStep === 4 && category !== null && selectedTier !== null && (
              <>
                <ReviewBookingSection
                  category={category}
                  selectedTier={selectedTier}
                  spaceDetails={spaceDetails}
                  visitFrequency={visitFrequency}
                  furnishingState={furnishingState}
                  selectedAddOns={selectedAddOns}
                  recommendedAssignment={
                    stepTwoPricing?.recommendedAssignment ?? ""
                  }
                  selectedDate={selectedDate}
                  selectedTimeSlot={selectedTimeSlot}
                  contactDetails={contactDetails}
                  addressDetails={addressDetails}
                  propertyAccess={propertyAccess}
                  onEditStep={handleGoToStep}
                  className="animate-booking-reveal"
                />

                <PaymentOrQuoteSection
                  isCustomQuote={isCustomQuote}
                  paymentMethod={paymentMethod}
                  quoteDeliveryChannel={quoteDeliveryChannel}
                  onPaymentMethodChange={handleSelectPaymentMethod}
                  onQuoteDeliveryChannelChange={handleSelectQuoteChannel}
                  contactEmail={contactDetails.email}
                  contactMobile={contactDetails.mobileNumber}
                  showError={showStepFourErrors}
                  className="animate-booking-reveal"
                />

                <TermsAgreementCheckbox
                  id="field-termsAgreement"
                  checked={agreedToTerms}
                  onChange={handleToggleTerms}
                  showError={showStepFourErrors}
                  className="animate-booking-reveal"
                />

                <BookingStepActions
                  showBack
                  continueLabel={
                    isCustomQuote
                      ? "Request Custom Quote"
                      : "Confirm & Reserve Crew"
                  }
                  shortContinueLabel={
                    isCustomQuote ? "Request Quote" : "Confirm"
                  }
                  onBack={handleBack}
                  onContinue={handleContinue}
                  onDisabledContinue={handleForm4DisabledContinue}
                  continueDisabled={!isForm4Valid}
                />
              </>
            )}
          </div>

          {/* Right: Sticky Live Quote Summary Frame */}
          <div className="lg:sticky lg:top-[var(--space-24)] lg:mt-[var(--space-32)] lg:w-[380px] lg:shrink-0 lg:self-start xl:w-[420px]">
            <LiveQuoteSummary
              mode={quoteMode}
              frequencyLabel={frequencyLabel}
              baseRate={baseRate}
              extraRoomsTotal={extraRoomsTotal}
              addOnsTotal={addOnsTotal}
              unitCondition={unitCondition}
              stepOneUpgrade={stepOneUpgrade}
              discount={discount}
              subtotalBeforeDiscount={
                discount ? subtotalBeforeDiscount : undefined
              }
              estimatedTotal={estimatedTotal}
              dueToday={dueToday}
              className="lg:static"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
