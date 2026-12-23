"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";

export type ServiceCardProps = {
  title: string;
  tags: string[];
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  className?: string;
};

export default function ServiceCard({
  title,
  tags,
  description,
  imageSrc,
  imageAlt,
  href,
  isExpanded = false,
  onToggleExpand,
  className = "",
}: ServiceCardProps) {
  const cardClasses = [
    "group relative block h-[460px] w-full overflow-hidden rounded-8 bg-surface-brand text-left",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const imageZoomClass = isExpanded
    ? "scale-105 motion-reduce:scale-100"
    : "group-hover:scale-105 group-focus-within:scale-105 motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100";

  const expandedScrimClass = isExpanded
    ? "opacity-100"
    : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100";

  const pillStateClasses = isExpanded
    ? "border-transparent bg-surface-secondary text-text-primary"
    : "border-border-on-primary bg-transparent text-text-on-primary group-hover:border-transparent group-hover:bg-surface-secondary group-hover:text-text-primary group-focus-within:border-transparent group-focus-within:bg-surface-secondary group-focus-within:text-text-primary";

  const accordionStateClasses = isExpanded
    ? "mt-[var(--space-12)] grid-rows-[1fr] opacity-100"
    : "mt-0 grid-rows-[0fr] opacity-0 group-hover:mt-[var(--space-12)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:mt-[var(--space-12)] group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100";

  return (
    <article data-service-card="" className={cardClasses}>
      {/* Background Photo */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        className={`object-cover transition-transform duration-500 ease-out motion-reduce:transition-none ${imageZoomClass}`}
      />

      {/* Base Bottom Scrim (Default State) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent 50%, color-mix(in srgb, var(--primitive-brand-mint-950) 80%, transparent) 100%)",
        }}
      />

      {/* Deeper Scrim (Hover / Focus / Expanded State) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[2] transition-opacity duration-300 ease-out ${expandedScrimClass}`}
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent 30%, var(--primitive-brand-mint-950) 90%)",
        }}
      />

      {/* Bottom-Anchored Content Stack */}
      <div className="pointer-events-none relative z-[5] flex h-full w-full flex-col justify-end px-[var(--card-padding-x)] py-[var(--card-padding-y)]">
        {/* Title & Tag Pills */}
        <div className="flex w-full flex-col gap-[var(--space-8)]">
          <h3 className="type-h6 w-full text-text-on-primary">{title}</h3>

          <div className="flex w-full flex-wrap items-start gap-[var(--space-8)]">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`type-body-tiny inline-flex items-center justify-center rounded-pill border px-[var(--space-8)] py-[var(--space-4)] font-bold whitespace-nowrap transition-colors duration-300 ease-out ${pillStateClasses}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Divider & Description */}
        <div
          className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${accordionStateClasses}`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-[var(--space-12)]">
              <div
                aria-hidden="true"
                className="h-px w-full bg-border-subtle-on-primary"
              />
              <p className="type-body-regular w-full text-text-on-primary">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): Stretched expand/collapse toggle button */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${title}`}
        className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border-on-primary lg:hidden"
      />

      {/* Mobile & Tablet (< lg): Expanded-state circular navigation button */}
      <Link
        href={href}
        aria-label={`View ${title} page`}
        tabIndex={isExpanded ? 0 : -1}
        aria-hidden={!isExpanded}
        onClick={(event) => event.stopPropagation()}
        className={[
          "absolute top-5 right-5 z-20 flex size-11 items-center justify-center rounded-full bg-button-brand text-text-primary shadow-xs transition-all duration-300 ease-out active:bg-button-brand-hover active:shadow-click-inner focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary motion-reduce:transition-none lg:hidden",
          isExpanded
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-75 opacity-0",
        ].join(" ")}
      >
        <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
      </Link>

      {/* Desktop (lg+): Stretched full-card link */}
      <Link
        href={href}
        aria-label={`Learn more about ${title}`}
        className="absolute inset-0 z-20 hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border-on-primary lg:block"
      />
    </article>
  );
}
