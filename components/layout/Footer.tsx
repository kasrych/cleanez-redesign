"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  MapPin,
  PhoneCall,
  TiktokLogo,
} from "@phosphor-icons/react";
import FooterBanner from "@/components/layout/FooterBanner";

const SERVICE_LINKS = [
  { label: "Residential Cleaning", href: "/#services" },
  { label: "Move-In / Out Cleaning", href: "/#services" },
  { label: "Commercial Cleaning", href: "/#services" },
] as const;

const QUICK_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Before and After", href: "/#before-after" },
  { label: "The CleanEZ Standard", href: "/#cleanez-standard" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Client Reviews", href: "/#reviews" },
  { label: "FAQs", href: "/#faqs" },
] as const;

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookLogo },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramLogo },
  { label: "TikTok", href: "https://tiktok.com", Icon: TiktokLogo },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedinLogo },
] as const;

type FooterProps = {
  showCtaBanner?: boolean;
};

export default function Footer({ showCtaBanner = true }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail("");
  };

  return (
    <footer className="w-full bg-surface-brand text-text-secondary-on-primary">
      {showCtaBanner && <FooterBanner />}

      <div className="mx-auto flex w-full max-w-[1679px] flex-col px-[var(--padding-horizontal)] pt-[var(--space-40)] lg:pt-[var(--space-24)]">
        {/* Newsletter Row */}
        <section
          aria-labelledby="footer-newsletter-heading"
          className="flex w-full flex-col gap-[var(--space-20)] pb-[var(--space-40)] lg:flex-row lg:items-center lg:justify-between lg:gap-[var(--space-40)] lg:pt-[var(--space-24)]"
        >
          <div className="flex flex-1 flex-col gap-[var(--space-12)]">
            <h3
              id="footer-newsletter-heading"
              className="font-heading font-bold text-[length:var(--fs-h4)] leading-[var(--lh-h4)] text-text-accent-on-primary"
            >
              Get Cleaning Promos &amp; Updates
            </h3>
            <p className="font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-secondary-on-primary">
              Join our mailing list for seasonal deep-clean discounts, new
              service areas, and home care tips.
            </p>
          </div>

          <div className="flex w-full flex-col gap-[var(--space-8)] lg:w-auto lg:shrink-0">
            <form
              onSubmit={handleSubscribe}
              className="flex w-full flex-col gap-[var(--space-8)] lg:flex-row lg:items-center"
            >
              <input
                type="email"
                name="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (subscribedEmail) setSubscribedEmail(null);
                }}
                required
                aria-label="Email address"
                placeholder="Enter your email address"
                className="h-12 w-full rounded-4 border border-border-primary bg-surface-primary pl-[var(--space-16)] pr-[var(--space-12)] py-[var(--space-4)] font-body text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-primary placeholder:text-text-body-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-brand-mint lg:w-[300px]"
              />
              <button
                type="submit"
                className="inline-flex h-12 min-h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-[var(--space-8)] whitespace-nowrap rounded-4 bg-button-brand px-[var(--space-24)] font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-primary transition-colors duration-200 hover:bg-button-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary lg:w-auto"
              >
                <span>Subscribe</span>
                <ArrowRight size={20} weight="regular" aria-hidden="true" />
              </button>
            </form>

            {subscribedEmail && (
              <p
                role="status"
                className="font-body text-[length:var(--fs-body-sm)] leading-[var(--lh-body-sm)] text-text-subtle-accent-on-primary"
              >
                Thanks for subscribing! We&apos;ll send promos &amp; updates to{" "}
                {subscribedEmail}.
              </p>
            )}
          </div>
        </section>

        {/* Top Divider */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-border-subtle-on-primary"
        />

        {/* Main Footer Links Grid (strictly CSS Grid: 1 -> 2 -> 4 columns) */}
        <div className="grid w-full grid-cols-1 gap-[var(--space-40)] py-[var(--space-40)] md:grid-cols-2 lg:grid-cols-4 lg:pb-[var(--space-24)]">
          {/* Column 1: Brand Summary & Socials */}
          <div className="flex flex-col items-start gap-[var(--space-16)]">
            <p className="font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-secondary-on-primary">
              Reliable residential, turnover, and commercial cleaning across
              Metro Manila. Upfront online pricing, background-checked cleaners,
              and all supplies included.
            </p>
            <div className="flex items-center gap-[var(--space-12)]">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-pill bg-overlay-subtle-on-primary text-icon-on-primary transition-colors duration-200 hover:bg-button-brand hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
                >
                  <Icon size={22} weight="regular" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="flex flex-col items-start gap-[var(--space-16)]">
            <h4 className="font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-on-primary">
              Services
            </h4>
            <ul className="flex flex-col gap-[var(--space-8)] lg:gap-[var(--space-12)]">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="rounded-4 font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-secondary-on-primary transition-colors duration-200 hover:text-text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="flex flex-col items-start gap-[var(--space-16)]">
            <h4 className="font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-on-primary">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-[var(--space-8)] lg:gap-[var(--space-12)]">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="rounded-4 font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-secondary-on-primary transition-colors duration-200 hover:text-text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us & Dispatch Hours */}
          <div className="flex flex-col items-start gap-[var(--space-12)]">
            <h4 className="font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-on-primary">
              Contact Us
            </h4>

            <div className="flex flex-col gap-[var(--space-12)]">
              <a
                href="tel:+639218546737"
                className="flex items-center gap-[var(--space-8)] rounded-4 font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-secondary-on-primary transition-colors duration-200 hover:text-text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
              >
                <PhoneCall
                  size={24}
                  weight="regular"
                  aria-hidden="true"
                  className="shrink-0 text-icon-on-primary"
                />
                <span>+63 921 854 6737</span>
              </a>

              <a
                href="mailto:info.cleanez24@gmail.com"
                className="flex items-center gap-[var(--space-8)] rounded-4 font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-secondary-on-primary transition-colors duration-200 hover:text-text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
              >
                <EnvelopeSimple
                  size={24}
                  weight="regular"
                  aria-hidden="true"
                  className="shrink-0 text-icon-on-primary"
                />
                <span className="break-all">info.cleanez24@gmail.com</span>
              </a>

              <div className="flex items-start gap-[var(--space-8)] font-body font-normal text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-secondary-on-primary">
                <MapPin
                  size={24}
                  weight="regular"
                  aria-hidden="true"
                  className="shrink-0 text-icon-on-primary"
                />
                <span>Metro Manila (NCR) and nearby Rizal areas</span>
              </div>
            </div>

            <div className="flex w-full max-w-[276px] flex-col gap-[var(--space-8)] rounded-8 border border-border-subtle-on-primary bg-overlay-subtle-on-primary p-[var(--space-12)]">
              <p className="font-body font-bold text-[length:var(--fs-body-reg)] leading-[var(--lh-body-reg)] text-text-accent-on-primary">
                Dispatch Hours
              </p>
              <div className="flex flex-col gap-[var(--space-4)] font-body font-normal text-[length:var(--fs-body-sm)] leading-[var(--lh-body-sm)] text-text-secondary-on-primary">
                <p>Mon to Sat: 7:00 AM to 8:00 PM</p>
                <p>Sun &amp; After-Hours: Scheduled bookings</p>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized Brand Wordmark */}
        <div className="w-full py-[var(--space-20)] lg:py-[var(--space-64)]">
          <Image
            src="/icons/brand-signature.svg"
            alt="CleanEZ"
            width={1120}
            height={323}
            className="h-auto w-full"
          />
        </div>

        {/* Bottom Divider */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-border-subtle-on-primary"
        />

        {/* Legal Bar */}
        <div className="flex w-full flex-col items-start gap-[var(--space-8)] py-[var(--space-24)] font-body font-normal text-[length:var(--fs-body-sm)] leading-[var(--lh-body-sm)] text-text-secondary-on-primary md:flex-row md:items-center md:justify-between">
          <p>© 2026 CleanEZ Philippines. All rights reserved.</p>
          <div className="flex items-center gap-[var(--space-24)] whitespace-nowrap">
            <Link
              href="/privacy-policy"
              className="rounded-4 transition-colors duration-200 hover:text-text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="rounded-4 transition-colors duration-200 hover:text-text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-on-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
