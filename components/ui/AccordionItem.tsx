"use client";

import { useId, type ReactNode } from "react";
import { Minus, Plus } from "@phosphor-icons/react";

export type AccordionItemProps = {
  question: string;
  answer: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  id?: string;
  className?: string;
};

export default function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  id,
  className = "",
}: AccordionItemProps) {
  const generatedId = useId();
  const baseId = id ?? generatedId;
  const buttonId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;

  return (
    <div
      className={`group relative w-full transition-[background-color,border-radius] duration-200 ease-out motion-reduce:transition-none ${
        isOpen ? "rounded-8 bg-surface-accent" : "rounded-none bg-transparent"
      } ${className}`}
    >
      <h3 className="w-full">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className={`flex w-full cursor-pointer items-center justify-between gap-[var(--space-20)] rounded-8 text-left transition-[padding] duration-200 ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-brand-navy motion-reduce:transition-none md:gap-[var(--space-24)] ${
            isOpen
              ? "px-[var(--space-20)] pt-[var(--space-20)] pb-[var(--space-12)] md:px-[var(--space-24)] md:pt-[var(--space-24)] md:pb-[var(--space-16)]"
              : "p-[var(--space-20)] md:p-[var(--space-24)]"
          }`}
        >
          <span className="type-h6 min-w-0 flex-1 text-text-primary">
            {question}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex size-5 shrink-0 items-center justify-center text-icon-primary"
          >
            {isOpen ? (
              <Minus size={20} weight="regular" />
            ) : (
              <Plus size={20} weight="regular" />
            )}
          </span>
        </button>
      </h3>

      {/* Smooth Grid-Row Answer Reveal */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="type-body-regular px-[var(--space-20)] pb-[var(--space-20)] text-text-body-primary md:px-[var(--space-24)] md:pb-[var(--space-24)]">
            {answer}
          </div>
        </div>
      </div>

      {/* Bottom Divider (closed only; desktop hover upgrades to 2px brand mint with zero layout shift) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 block transition-[height,background-color,opacity] duration-200 ease-out motion-reduce:transition-none ${
          isOpen
            ? "h-px bg-transparent opacity-0"
            : "h-px bg-border-primary opacity-100 lg:group-hover:h-[2px] lg:group-hover:bg-border-brand-mint"
        }`}
      />
    </div>
  );
}
