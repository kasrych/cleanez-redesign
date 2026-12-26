"use client";

export interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  id?: string;
  ariaLabel?: string;
  ariaValueText?: string;
  className?: string;
}

export default function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  id,
  ariaLabel,
  ariaValueText,
  className = "",
}: SliderProps) {
  const range = max - min;
  const rawRatio = range > 0 ? (value - min) / range : 0;
  const ratio = Math.min(1, Math.max(0, rawRatio));

  // Keep the 24px thumb flush inside [0, 100%] bounds at min and max
  const thumbCenter = `calc(${ratio} * (100% - 24px) + 12px)`;
  const fillWidth = ratio === 0 ? "0px" : thumbCenter;

  return (
    <div
      className={`relative flex h-10 w-full items-center select-none ${
        disabled ? "opacity-50" : ""
      } ${className}`}
    >
      {/* Native Range Input (full 40px touch hit area + keyboard/drag support) */}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        onChange={(event) => onChange(Number(event.target.value))}
        className={`peer absolute inset-0 z-20 m-0 h-full w-full appearance-none opacity-0 ${
          disabled
            ? "cursor-not-allowed"
            : "cursor-grab active:cursor-grabbing"
        }`}
      />

      {/* Base Track (Unfilled) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-2 w-full overflow-hidden rounded-full bg-surface-primary-hover ring-1 ring-inset ring-border-secondary/40"
      >
        {/* Active Fill Track */}
        <div
          className="h-full rounded-full bg-surface-brand transition-[width] duration-150 ease-out motion-reduce:transition-none"
          style={{ width: fillWidth }}
        />
      </div>

      {/* Custom Circular Thumb */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 z-10 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-border-brand-navy bg-surface-secondary shadow-xs transition-[left,transform,box-shadow] duration-150 ease-out motion-reduce:transition-none ${
          disabled
            ? ""
            : "peer-hover:scale-105 peer-active:scale-110 peer-active:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-border-brand-navy"
        }`}
        style={{ left: thumbCenter }}
      />
    </div>
  );
}
