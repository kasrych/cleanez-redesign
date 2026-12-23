export type TabPillProps = {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  role?: "tab" | "button";
  ariaControls?: string;
  className?: string;
};

export default function TabPill({
  label,
  isActive = false,
  onClick,
  role = "tab",
  ariaControls,
  className = "",
}: TabPillProps) {
  const ariaProps =
    role === "tab"
      ? {
          role: "tab" as const,
          "aria-selected": isActive,
          ...(ariaControls ? { "aria-controls": ariaControls } : {}),
        }
      : {
          "aria-pressed": isActive,
        };

  return (
    <button
      type="button"
      onClick={onClick}
      {...ariaProps}
      className={[
        "type-body-regular inline-flex shrink-0 cursor-pointer items-center gap-[var(--space-8)] rounded-pill border px-[var(--space-16)] py-[var(--space-8)] font-medium whitespace-nowrap select-none transition-colors duration-200 ease-out active:shadow-click-inner focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy",
        isActive
          ? "border-transparent bg-button-primary text-text-on-primary"
          : "border-border-secondary bg-surface-secondary text-text-primary hover:border-border-brand-navy hover:bg-surface-primary-hover",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "size-4 shrink-0 rounded-full transition-colors duration-200 ease-out",
          isActive
            ? "border-[3px] border-border-on-primary bg-icon-brand"
            : "bg-border-secondary",
        ].join(" ")}
      />
      <span>{label}</span>
    </button>
  );
}
