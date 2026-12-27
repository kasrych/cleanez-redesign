export interface BookingSectionHeadingProps {
  number?: string | number;
  title: string;
  helperText?: string;
  as?: "h2" | "h3" | "h4";
  id?: string;
  className?: string;
}

export default function BookingSectionHeading({
  number,
  title,
  helperText,
  as = "h3",
  id,
  className = "",
}: BookingSectionHeadingProps) {
  const HeadingTag = as;
  const hasNumber = number !== undefined && String(number).trim() !== "";
  const formattedNumber = hasNumber ? String(number).padStart(2, "0") : null;

  return (
    <div
      className={`flex w-full flex-col items-start gap-[var(--space-8)] ${className}`}
    >
      <div className="flex w-full items-baseline gap-[var(--space-12)]">
        {formattedNumber && (
          <span
            aria-hidden="true"
            className="type-body-regular shrink-0 font-medium text-text-body-secondary tabular-nums"
          >
            {formattedNumber}
          </span>
        )}
        <HeadingTag
          id={id}
          className="type-h6 min-w-0 flex-1 text-text-primary md:type-h5 lg:type-h6 xl:type-h5"
        >
          {title}
        </HeadingTag>
      </div>

      {helperText && (
        <p className="type-body-sm w-full text-text-body-secondary">
          {helperText}
        </p>
      )}
    </div>
  );
}
