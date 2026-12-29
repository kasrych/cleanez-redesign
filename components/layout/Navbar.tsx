"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, List, X } from "@phosphor-icons/react";
import BrandLogo from "@/components/ui/BrandLogo";
import Button, { getButtonClasses } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
  { label: "About Us", href: "/about", sectionId: null },
  { label: "FAQs", href: "/#faqs", sectionId: "faq" },
] as const;

const TOP_THRESHOLD = 10;
const HIDE_THRESHOLD = 40;

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isHoveringTopZone, setIsHoveringTopZone] = useState(false);
  const [isHoveringHeader, setIsHoveringHeader] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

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

  // Scroll-spy for homepage anchor sections
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_LINKS.map((l) => l.sectionId).filter(
      (id): id is NonNullable<typeof id> => id !== null
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        });

        const firstVisible = sectionIds.find((id) => visibleIds.has(id));
        if (firstVisible) {
          setActiveSectionId(firstVisible);
        } else if (window.scrollY < 400) {
          setActiveSectionId(null);
        }
      },
      {
        rootMargin: "-96px 0px -45% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  const isShown =
    isMenuOpen || isAtTop || isVisible || isHoveringTopZone || isHoveringHeader;
  const hasSurfaceFill = isMenuOpen || !isAtTop;
  const isHeroTransparent = pathname === "/" && !hasSurfaceFill;
  const isBookingPage = pathname?.startsWith("/book") ?? false;

  const isLinkActive = (link: (typeof NAV_LINKS)[number]): boolean => {
    if (isBookingPage) return false;
    if (link.sectionId === null) {
      return (
        pathname === link.href ||
        Boolean(pathname?.startsWith(`${link.href}/`))
      );
    }
    return pathname === "/" && !isAtTop && activeSectionId === link.sectionId;
  };

  const closeMenu = () => setIsMenuOpen(false);

  const logoColorClass = isHeroTransparent
    ? "text-text-on-primary"
    : "text-text-primary";
  const linkColorClass = isHeroTransparent
    ? "text-text-on-primary"
    : "text-text-primary";
  const menuIconColorClass = isHeroTransparent
    ? "text-icon-on-primary"
    : "text-icon-primary";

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
        {/* Top Bar (Base Layer) */}
        <div className="relative mx-auto flex w-full max-w-[1679px] shrink-0 items-center justify-between px-[var(--padding-horizontal)] py-[var(--space-16)] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Left: Logo (+ Wordmark on lg+) */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="CleanEZ home"
            className={`inline-flex items-center gap-[var(--space-12)] justify-self-start rounded-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${logoColorClass}`}
          >
            <BrandLogo className="size-10 shrink-0 lg:size-10" />
            <span className="type-h5 hidden pt-1 lg:inline">
              CleanEZ
            </span>
          </Link>

          {/* Center: Desktop Navigation Links (lg+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-[var(--space-24)] justify-self-center lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = isLinkActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    if (link.sectionId) {
                      setActiveSectionId(link.sectionId);
                    }
                  }}
                  className={`group type-body-regular relative inline-flex items-center whitespace-nowrap rounded-4 py-[var(--space-4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${linkColorClass} ${
                    isActive ? "font-bold" : "font-medium"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-0 h-[2px] rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "w-full bg-text-accent-on-primary"
                        : "w-0 bg-text-primary group-hover:w-full group-focus-visible:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop CTA (lg+) & Mobile/Tablet Menu Toggle (< lg) */}
          <div className="flex items-center justify-self-end">
            <div className="hidden lg:block">
              {isBookingPage ? (
                <Button
                  href="/"
                  variant="tertiary"
                  size="lg"
                  leftIcon={
                    <ArrowLeft size={20} weight="regular" aria-hidden="true" />
                  }
                >
                  Back to Home
                </Button>
              ) : (
                <Button href="/book" variant="primary" size="lg">
                  Book an Appointment
                </Button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className={`inline-flex size-8 items-center justify-center rounded-4 transition-colors duration-200 hover:bg-button-tertiary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy lg:hidden ${menuIconColorClass}`}
            >
              {isMenuOpen ? (
                <X size={32} weight="regular" aria-hidden="true" />
              ) : (
                <List size={32} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Hero Spotlight Reveal Overlay Layer (homepage transparent top state only) */}
        {isHeroTransparent && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 select-none"
            style={{
              clipPath:
                "circle(var(--hero-spot-r, 0px) at var(--hero-spot-vx, -999px) var(--hero-spot-vy, -999px))",
            }}
          >
            <div className="mx-auto flex w-full max-w-[1679px] shrink-0 items-center justify-between px-[var(--padding-horizontal)] py-[var(--space-16)] lg:grid lg:grid-cols-[1fr_auto_1fr]">
              {/* Left: Navy Logo + Wordmark */}
              <div className="inline-flex items-center gap-[var(--space-12)] justify-self-start text-text-primary">
                <BrandLogo className="size-10 shrink-0 lg:size-10" />
                <span className="type-h5 hidden pt-1 lg:inline">
                  CleanEZ
                </span>
              </div>

              {/* Center: Navy Desktop Navigation Links */}
              <div className="hidden items-center gap-[var(--space-24)] justify-self-center lg:flex">
                {NAV_LINKS.map((link) => (
                  <span
                    key={link.href}
                    className="type-body-regular whitespace-nowrap font-medium text-text-primary"
                  >
                    {link.label}
                  </span>
                ))}
              </div>

              {/* Right: Inverted Brand-Mint CTA (lg+) & Navy Hamburger (< lg) */}
              <div className="flex items-center justify-self-end">
                <div className="hidden lg:block">
                  <div
                    className={getButtonClasses({
                      variant: "brand",
                      size: "lg",
                    })}
                  >
                    <span>Book an Appointment</span>
                  </div>
                </div>

                <span className="inline-flex size-8 items-center justify-center text-icon-primary lg:hidden">
                  <List size={32} weight="regular" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        )}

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
                {NAV_LINKS.map((link) => {
                  const isActive = isLinkActive(link);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => {
                        if (link.sectionId) {
                          setActiveSectionId(link.sectionId);
                        }
                        closeMenu();
                      }}
                      className={`type-body-lg flex min-h-12 w-full items-center rounded-4 px-[var(--space-12)] py-[var(--space-12)] text-text-primary transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-navy ${
                        isActive
                          ? "border-l-2 border-text-accent-on-primary bg-surface-primary-mint font-bold"
                          : "font-medium hover:bg-surface-primary-hover"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div
                aria-hidden="true"
                className="h-px w-full shrink-0 bg-border-primary"
              />
            </div>

            <div className="w-full pt-[var(--space-20)]">
              {isBookingPage ? (
                <Button
                  href="/"
                  variant="tertiary"
                  size="lg"
                  fullWidth
                  onClick={closeMenu}
                  leftIcon={
                    <ArrowLeft size={20} weight="regular" aria-hidden="true" />
                  }
                >
                  Back to Home
                </Button>
              ) : (
                <Button
                  href="/book"
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={closeMenu}
                >
                  Book an Appointment
                </Button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
