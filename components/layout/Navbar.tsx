"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/#faqs" },
] as const;

const TOP_THRESHOLD = 10;
const HIDE_THRESHOLD = 40;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isHoveringTopZone, setIsHoveringTopZone] = useState(false);
  const [isHoveringHeader, setIsHoveringHeader] = useState(false);

  const lastScrollY = useRef(0);
  const isMenuOpenRef = useRef(false);

  useEffect(() => {
    isMenuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);

  // Track scroll position & direction for hide-on-scroll-down / reveal-on-scroll-up
  useEffect(() => {
    const syncInitialScroll = () => {
      const initialY = Math.max(0, window.scrollY);
      lastScrollY.current = initialY;
      setIsAtTop(initialY <= TOP_THRESHOLD);
    };

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const atTop = currentY <= TOP_THRESHOLD;
      setIsAtTop(atTop);

      if (isMenuOpenRef.current) {
        setIsVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (atTop) {
        setIsVisible(true);
      } else if (currentY > HIDE_THRESHOLD && currentY > lastScrollY.current) {
        setIsVisible(false);
      } else if (currentY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    syncInitialScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll and listen for Escape while mobile/tablet menu is open
  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Automatically close mobile/tablet menu if viewport expands to desktop (lg)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const isShown =
    isMenuOpen || isAtTop || isVisible || isHoveringTopZone || isHoveringHeader;
  const hasSurfaceFill = isMenuOpen || !isAtTop;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* Invisible fixed top hover-trigger zone (24px) to reveal hidden navbar */}
      <div
        aria-hidden="true"
        onMouseEnter={() => setIsHoveringTopZone(true)}
        onMouseLeave={() => setIsHoveringTopZone(false)}
        className="fixed top-0 inset-x-0 z-40 h-6"
      />

      <header
        onMouseEnter={() => {
          setIsHoveringHeader(true);
          setIsHoveringTopZone(false);
        }}
        onMouseLeave={() => setIsHoveringHeader(false)}
        className={[
          "fixed top-0 inset-x-0 z-50 w-full transition-[transform,background-color] duration-300 ease-out",
          isShown ? "translate-y-0" : "-translate-y-full",
          hasSurfaceFill ? "bg-surface-primary" : "bg-transparent",
          isMenuOpen ? "flex h-dvh flex-col lg:block lg:h-auto" : "",
        ].join(" ")}
      >
        {/* Top Bar */}
        <div className="mx-auto flex w-full max-w-[1679px] shrink-0 items-center justify-between px-[var(--padding-horizontal)] py-[var(--space-16)] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Left: Logo (+ Wordmark on lg+) */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="CleanEZ home"
            className="inline-flex items-center gap-[var(--space-12)] justify-self-start rounded-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
          >
            <Image
              src="/icons/logo.svg"
              alt=""
              width={56}
              height={56}
              priority
              className="size-10 shrink-0 lg:size-14"
            />
            <span className="hidden font-heading font-bold text-[length:var(--fs-h5)] leading-[var(--lh-h5)] text-text-primary lg:inline">
              CleanEZ
            </span>
          </Link>

          {/* Center: Desktop Navigation Links (lg+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-[var(--space-24)] justify-self-center lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-4 font-body font-medium text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-primary transition-colors duration-200 hover:text-text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Desktop CTA (lg+) & Mobile/Tablet Menu Toggle (< lg) */}
          <div className="flex items-center justify-self-end">
            <Link
              href="/book"
              className="hidden h-12 min-h-12 shrink-0 items-center justify-center gap-[var(--space-8)] whitespace-nowrap rounded-4 bg-button-primary px-[var(--space-24)] font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-on-primary transition-colors duration-200 hover:bg-button-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy lg:inline-flex"
            >
              Book an Appointment
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex size-8 items-center justify-center rounded-4 text-icon-primary transition-colors duration-200 hover:bg-button-tertiary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy lg:hidden"
            >
              {isMenuOpen ? (
                <X size={32} weight="regular" aria-hidden="true" />
              ) : (
                <List size={32} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Expanded Mobile / Tablet Menu Panel (< lg) */}
        {isMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="flex flex-1 flex-col justify-between overflow-y-auto border-b border-border-primary bg-surface-primary px-[var(--padding-horizontal)] py-[var(--space-20)] lg:hidden"
          >
            <div className="flex w-full flex-col gap-[var(--space-16)]">
              <nav
                aria-label="Mobile navigation"
                className="flex w-full flex-col gap-[var(--space-8)]"
              >
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-12 w-full items-center rounded-4 py-[var(--space-12)] font-body font-medium text-[length:var(--fs-body-lg)] leading-[var(--lh-body-lg)] text-text-primary transition-colors duration-200 hover:text-text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div
                aria-hidden="true"
                className="h-px w-full shrink-0 bg-border-primary"
              />
            </div>

            <div className="w-full pt-[var(--space-20)]">
              <Link
                href="/book"
                onClick={closeMenu}
                className="inline-flex h-12 min-h-12 w-full items-center justify-center gap-[var(--space-8)] rounded-4 bg-button-primary px-[var(--space-24)] font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-on-primary transition-colors duration-200 hover:bg-button-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy"
              >
                Book an Appointment
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
