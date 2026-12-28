"use client";

import { useEffect, useId, useMemo, useState } from "react";
import BookingSectionHeading from "@/components/booking/BookingSectionHeading";
import SelectDropdown, {
  type SelectDropdownOption,
} from "@/components/ui/SelectDropdown";
import TextInput from "@/components/ui/TextInput";
import {
  fetchPhBarangays,
  fetchPhCities,
  fetchPhProvinces,
  type PhLocationItem,
  type PhProvince,
} from "@/lib/phLocations";

export interface AddressDetailsState {
  provinceCode: string;
  provinceName: string;
  cityCode: string;
  cityName: string;
  barangayCode: string;
  barangayName: string;
  street: string;
  unitFloor: string;
  landmark: string;
}

export type AddressRequiredField =
  | "provinceCode"
  | "cityCode"
  | "barangayCode"
  | "street"
  | "unitFloor";

export type AddressDetailsErrors = Partial<
  Record<AddressRequiredField, string>
>;

export const INITIAL_ADDRESS_DETAILS: AddressDetailsState = {
  provinceCode: "",
  provinceName: "",
  cityCode: "",
  cityName: "",
  barangayCode: "",
  barangayName: "",
  street: "",
  unitFloor: "",
  landmark: "",
};

export function validateAddressField(
  field: AddressRequiredField,
  details: AddressDetailsState
): string | undefined {
  switch (field) {
    case "provinceCode":
      return details.provinceCode.trim()
        ? undefined
        : "Please select a province.";
    case "cityCode":
      return details.cityCode.trim()
        ? undefined
        : "Please select a city or municipality.";
    case "barangayCode":
      return details.barangayCode.trim()
        ? undefined
        : "Please select a barangay.";
    case "street":
      return details.street.trim()
        ? undefined
        : "Please enter your street, building, or subdivision.";
    case "unitFloor":
      return details.unitFloor.trim()
        ? undefined
        : "Please enter your unit, floor, or house number.";
  }
}

export function validateAddressDetails(
  details: AddressDetailsState
): AddressDetailsErrors {
  const errors: AddressDetailsErrors = {};
  const fields: AddressRequiredField[] = [
    "provinceCode",
    "cityCode",
    "barangayCode",
    "street",
    "unitFloor",
  ];
  for (const field of fields) {
    const err = validateAddressField(field, details);
    if (err) errors[field] = err;
  }
  return errors;
}

export function isAddressDetailsValid(details: AddressDetailsState): boolean {
  return Object.keys(validateAddressDetails(details)).length === 0;
}

export interface AddressSectionProps {
  value: AddressDetailsState;
  onChange: (next: AddressDetailsState) => void;
  showAllErrors?: boolean;
  className?: string;
}

export default function AddressSection({
  value,
  onChange,
  showAllErrors = false,
  className = "",
}: AddressSectionProps) {
  const headingId = useId();

  const [provinces, setProvinces] = useState<PhProvince[]>([]);
  const [cities, setCities] = useState<PhLocationItem[]>([]);
  const [barangays, setBarangays] = useState<PhLocationItem[]>([]);

  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [loadingBarangays, setLoadingBarangays] = useState(false);

  const [touched, setTouched] = useState<Record<AddressRequiredField, boolean>>(
    {
      provinceCode: false,
      cityCode: false,
      barangayCode: false,
      street: false,
      unitFloor: false,
    }
  );

  // Fetch Provinces on mount
  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoadingProvinces(true);
      try {
        const list = await fetchPhProvinces();
        if (active) setProvinces(list);
      } catch {
        if (active) setProvinces([]);
      } finally {
        if (active) setLoadingProvinces(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  // Fetch Cities when provinceCode changes
  useEffect(() => {
    if (!value.provinceCode) return;
    let active = true;
    const load = async () => {
      setLoadingCities(true);
      try {
        const list = await fetchPhCities(value.provinceCode);
        if (active) setCities(list);
      } catch {
        if (active) setCities([]);
      } finally {
        if (active) setLoadingCities(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [value.provinceCode]);

  // Fetch Barangays when cityCode changes
  useEffect(() => {
    if (!value.cityCode) return;
    let active = true;
    const load = async () => {
      setLoadingBarangays(true);
      try {
        const list = await fetchPhBarangays(value.cityCode);
        if (active) setBarangays(list);
      } catch {
        if (active) setBarangays([]);
      } finally {
        if (active) setLoadingBarangays(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [value.cityCode]);

  const provinceOptions: SelectDropdownOption[] = useMemo(
    () => provinces.map((item) => ({ value: item.code, label: item.name })),
    [provinces]
  );

  const cityOptions: SelectDropdownOption[] = useMemo(
    () =>
      value.provinceCode
        ? cities.map((item) => ({ value: item.code, label: item.name }))
        : [],
    [cities, value.provinceCode]
  );

  const barangayOptions: SelectDropdownOption[] = useMemo(
    () =>
      value.cityCode
        ? barangays.map((item) => ({ value: item.code, label: item.name }))
        : [],
    [barangays, value.cityCode]
  );

  const markTouched = (field: AddressRequiredField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const getVisibleError = (field: AddressRequiredField): string | undefined => {
    if (!touched[field] && !showAllErrors) return undefined;
    return validateAddressField(field, value);
  };

  const handleProvinceChange = (code: string, option: SelectDropdownOption) => {
    if (code === value.provinceCode) return;
    setCities([]);
    setBarangays([]);
    setTouched((prev) => ({
      ...prev,
      provinceCode: true,
      cityCode: false,
      barangayCode: false,
    }));
    onChange({
      ...value,
      provinceCode: code,
      provinceName: option.label,
      cityCode: "",
      cityName: "",
      barangayCode: "",
      barangayName: "",
    });
  };

  const handleCityChange = (code: string, option: SelectDropdownOption) => {
    if (code === value.cityCode) return;
    setBarangays([]);
    setTouched((prev) => ({
      ...prev,
      cityCode: true,
      barangayCode: false,
    }));
    onChange({
      ...value,
      cityCode: code,
      cityName: option.label,
      barangayCode: "",
      barangayName: "",
    });
  };

  const handleBarangayChange = (code: string, option: SelectDropdownOption) => {
    setTouched((prev) => ({ ...prev, barangayCode: true }));
    onChange({
      ...value,
      barangayCode: code,
      barangayName: option.label,
    });
  };

  const isCityDisabled = !value.provinceCode;
  const isBarangayDisabled = !value.cityCode;

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-full flex-col gap-[var(--space-16)] rounded-none border-x-0 border-y border-border-primary bg-surface-secondary p-[var(--booking-card-padding)] lg:rounded-12 lg:border ${className}`}
    >
      <BookingSectionHeading
        id={headingId}
        number="02"
        title="Where should our team clean?"
        helperText="Enter your complete address so your assigned crew arrives on time."
      />

      <div className="flex w-full flex-col gap-[var(--space-12)]">
        {/* Row 1: Province + City or Municipality */}
        <div className="grid w-full grid-cols-1 gap-[var(--space-12)] md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <SelectDropdown
            id="field-province"
            containerClassName="scroll-mt-28"
            label="Province"
            required
            placeholder="Select province"
            searchPlaceholder="Search province..."
            options={provinceOptions}
            value={value.provinceCode}
            loading={loadingProvinces}
            onChange={handleProvinceChange}
            onBlur={() => markTouched("provinceCode")}
            error={getVisibleError("provinceCode")}
          />

          <SelectDropdown
            id="field-city"
            containerClassName="scroll-mt-28"
            label="City or Municipality"
            required={!isCityDisabled}
            disabled={isCityDisabled}
            placeholder="Select city"
            searchPlaceholder="Search city or municipality..."
            options={cityOptions}
            value={value.cityCode}
            loading={loadingCities}
            onChange={handleCityChange}
            onBlur={() => {
              if (!isCityDisabled) markTouched("cityCode");
            }}
            error={
              isCityDisabled && !showAllErrors
                ? undefined
                : getVisibleError("cityCode")
            }
          />
        </div>

        {/* Row 2: Barangay (Full Width) */}
        <SelectDropdown
          id="field-barangay"
          containerClassName="scroll-mt-28"
          label="Barangay"
          required={!isBarangayDisabled}
          disabled={isBarangayDisabled}
          placeholder="Select barangay"
          searchPlaceholder="Search barangay..."
          options={barangayOptions}
          value={value.barangayCode}
          loading={loadingBarangays}
          onChange={handleBarangayChange}
          onBlur={() => {
            if (!isBarangayDisabled) markTouched("barangayCode");
          }}
          error={
            isBarangayDisabled && !showAllErrors
              ? undefined
              : getVisibleError("barangayCode")
          }
        />

        {/* Row 3: Street, Building, or Subdivision + Unit, Floor, or House No. */}
        <div className="grid w-full grid-cols-1 gap-[var(--space-12)] md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <TextInput
            id="field-street"
            containerClassName="scroll-mt-28"
            size="lg"
            label="Street, Building, or Subdivision"
            required
            placeholder="e.g., E. Rodriguez Jr. Ave., The Grove"
            autoComplete="street-address"
            value={value.street}
            onChange={(event) =>
              onChange({ ...value, street: event.target.value })
            }
            onBlur={() => markTouched("street")}
            error={getVisibleError("street")}
          />

          <TextInput
            id="field-unitFloor"
            containerClassName="scroll-mt-28"
            size="lg"
            label="Unit, Floor, or House No."
            required
            placeholder="e.g., Tower B, Unit 1408 or House 12"
            value={value.unitFloor}
            onChange={(event) =>
              onChange({ ...value, unitFloor: event.target.value })
            }
            onBlur={() => markTouched("unitFloor")}
            error={getVisibleError("unitFloor")}
          />
        </div>

        {/* Row 4: Nearest Landmark (Optional) */}
        <TextInput
          size="lg"
          label="Nearest Landmark"
          labelSuffix="(Optional)"
          placeholder="e.g., Across Tiendesitas, beside Main Gate 2"
          value={value.landmark}
          onChange={(event) =>
            onChange({ ...value, landmark: event.target.value })
          }
        />
      </div>
    </section>
  );
}
