"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { CaretDown, Check, MagnifyingGlass } from "@phosphor-icons/react";
import type { TextInputSize } from "@/components/ui/TextInput";

export interface SelectDropdownOption {
  value: string;
  label: string;
}

export interface SelectDropdownProps {
  label?: string;
  ariaLabel?: string;
  required?: boolean;
  options: readonly SelectDropdownOption[];
  value: string;
  onChange: (value: string, option: SelectDropdownOption) => void;
  onBlur?: () => void;
  placeholder?: string;
  searchPlaceholder?: string;
  searchable?: boolean;
  showCaret?: boolean;
  disabled?: boolean;
  loading?: boolean;
  error?: string | boolean;
  emptyMessage?: string;
  size?: TextInputSize;
  id?: string;
  containerClassName?: string;
  triggerClassName?: string;
  menuClassName?: string;
}

const TRIGGER_SIZE_CLASSES: Record<TextInputSize, string> = {
  lg: "h-12 pl-[var(--space-16)] pr-[var(--space-12)] py-[var(--space-4)] gap-[var(--space-8)] rounded-4",
  md: "h-10 pl-[var(--space-12)] pr-[var(--space-12)] py-[var(--space-4)] gap-[var(--space-8)] rounded-4",
  sm: "h-8 pl-[var(--space-12)] pr-[var(--space-12)] py-[var(--space-4)] gap-[var(--space-8)] rounded-4",
};

const TEXT_SIZE_CLASSES: Record<TextInputSize, string> = {
  lg: "type-body-regular",
  md: "type-body-regular",
  sm: "type-body-sm",
};

export default function SelectDropdown({
  label,
  ariaLabel,
  required = false,
  options,
  value,
  onChange,
  onBlur,
  placeholder = "Select an option",
  searchPlaceholder = "Search...",
  searchable = true,
  showCaret = true,
  disabled = false,
  loading = false,
  error,
  emptyMessage = "No matches found",
  size = "lg",
  id,
  containerClassName = "",
  triggerClassName = "",
  menuClassName = "",
}: SelectDropdownProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listboxId = `${triggerId}-listbox`;
  const messageId = `${triggerId}-message`;

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(trimmed));
  }, [options, query]);

  const activeHighlightIndex =
    filteredOptions.length === 0
      ? -1
      : Math.min(Math.max(highlightedIndex, 0), filteredOptions.length - 1);

  const hasError = Boolean(error);
  const errorMessage =
    typeof error === "string" && error.trim() !== "" ? error : null;

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);
    setQuery("");
    onBlur?.();
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  const openMenu = () => {
    if (disabled) return;
    const selectedIdx = options.findIndex((opt) => opt.value === value);
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setQuery("");
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;

    const frameId = window.requestAnimationFrame(() => {
      if (searchable) {
        searchInputRef.current?.focus();
      } else {
        menuRef.current?.focus();
      }
    });

    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
        onBlur?.();
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [isOpen, onBlur, searchable]);

  useEffect(() => {
    if (!isOpen || activeHighlightIndex < 0) return;
    optionRefs.current[activeHighlightIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [isOpen, activeHighlightIndex]);

  const handleSelect = (option: SelectDropdownOption) => {
    onChange(option.value, option);
    setIsOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredOptions.length === 0) return;
      setHighlightedIndex((prev) => (prev + 1) % filteredOptions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredOptions.length === 0) return;
      setHighlightedIndex(
        (prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (
        activeHighlightIndex >= 0 &&
        filteredOptions[activeHighlightIndex]
      ) {
        handleSelect(filteredOptions[activeHighlightIndex]);
      }
    }
  };

  const triggerStateClasses = disabled
    ? "cursor-not-allowed border-border-disabled bg-surface-disabled"
    : hasError
      ? "cursor-pointer border-border-error bg-surface-primary ring-1 ring-inset ring-border-error"
      : isOpen
        ? "cursor-pointer border-border-brand-mint bg-surface-primary ring-1 ring-inset ring-border-brand-mint"
        : "cursor-pointer border-border-primary bg-surface-primary lg:hover:border-border-brand-navy focus-visible:border-border-brand-mint focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-border-brand-mint";

  return (
    <div
      ref={containerRef}
      className={`relative flex w-full flex-col gap-[var(--space-4)] ${containerClassName}`}
    >
      {/* Label */}
      {label && (
        <label
          htmlFor={triggerId}
          className={`type-body-sm font-medium ${
            disabled ? "text-text-primary" : "text-text-primary"
          }`}
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-icon-required">
              *
            </span>
          )}
        </label>
      )}

      {/* Trigger Button */}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-describedby={errorMessage ? messageId : undefined}
        onClick={() => {
          if (isOpen) {
            closeMenu(false);
          } else {
            openMenu();
          }
        }}
        className={`flex w-full items-center justify-between border text-left outline-none transition-colors duration-200 ${TRIGGER_SIZE_CLASSES[size]} ${triggerStateClasses} ${triggerClassName}`}
      >
        <span
          className={`min-w-0 flex-1 truncate ${TEXT_SIZE_CLASSES[size]} ${
            disabled
              ? "text-text-disabled"
              : selectedOption
                ? "text-text-primary"
                : "text-text-body-secondary"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        {showCaret && (
          <CaretDown
            size={18}
            weight="regular"
            aria-hidden="true"
            className={`shrink-0 transition-transform duration-200 ${
              disabled ? "text-icon-disabled" : "text-icon-primary"
            } ${isOpen ? "rotate-180" : ""}`}
          />
        )}
      </button>

      {/* Open Floating Popover Menu */}
      {isOpen && !disabled && (
        <div
          ref={menuRef}
          tabIndex={searchable ? undefined : -1}
          onKeyDown={handleMenuKeyDown}
          className={`absolute top-full left-0 z-50 mt-[var(--space-4)] flex w-full flex-col overflow-hidden rounded-4 border border-border-secondary bg-surface-secondary shadow-md outline-none ${menuClassName}`}
        >
          {/* Optional Pinned Search Filter */}
          {searchable && (
            <div className="border-b border-border-primary p-[var(--space-8)]">
              <div className="flex h-9 w-full items-center gap-[var(--space-8)] rounded-4 border border-border-secondary bg-surface-primary px-[var(--space-12)]">
                <MagnifyingGlass
                  size={16}
                  weight="regular"
                  aria-hidden="true"
                  className="shrink-0 text-icon-primary-secondary"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setHighlightedIndex(0);
                  }}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  className="type-body-sm min-w-0 flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-body-secondary focus:outline-none focus:ring-0"
                />
              </div>
            </div>
          )}

          {/* Scrollable Option List */}
          <ul
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel ?? label ?? placeholder}
            className="max-h-60 w-full overflow-y-auto py-[var(--space-4)]"
          >
            {loading ? (
              <li className="type-body-sm px-[var(--space-12)] py-[var(--space-8)] text-text-body-secondary">
                Loading...
              </li>
            ) : filteredOptions.length === 0 ? (
              <li className="type-body-sm px-[var(--space-12)] py-[var(--space-8)] text-text-body-secondary">
                {emptyMessage}
              </li>
            ) : (
              filteredOptions.map((option, index) => {
                const isSelected = option.value === value;
                const isHighlighted = index === activeHighlightIndex;

                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                    className="px-[var(--space-4)]"
                  >
                    <button
                      ref={(el) => {
                        optionRefs.current[index] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setHighlightedIndex(index)}
                      onClick={() => handleSelect(option)}
                      className={`type-body-sm flex w-full cursor-pointer items-center justify-between gap-[var(--space-8)] rounded-4 px-[var(--space-12)] py-[var(--space-8)] text-left transition-colors duration-150 ${
                        isSelected
                          ? "bg-surface-primary-mint font-bold text-text-primary"
                          : isHighlighted
                            ? "bg-surface-primary-hover text-text-primary"
                            : "text-text-primary hover:bg-surface-primary-hover"
                      }`}
                    >
                      <span className="min-w-0 flex-1 truncate">
                        {option.label}
                      </span>
                      {isSelected && (
                        <Check
                          size={14}
                          weight="bold"
                          aria-hidden="true"
                          className="shrink-0 text-icon-primary"
                        />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <p id={messageId} role="alert" className="type-body-sm text-text-error">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
