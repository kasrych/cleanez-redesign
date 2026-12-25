<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

---

# CleanEZ Workspace Rules

## Tech Stack
- Next.js (App Router), TypeScript, Tailwind CSS v4.
- UI Icons: `@phosphor-icons/react` ONLY. Do NOT install `lucide-react`, `heroicons`, or other icon libraries.
  - In Client Components (`"use client"`), import from `@phosphor-icons/react`.
  - In Server Components, import from `@phosphor-icons/react/dist/ssr`.

## Design System & Tokens
- `app/globals.css` is the single source of truth for all colors, typography, spacing, radii, and layout variables (exported from Figma Tokens Studio).
- NEVER hardcode hex codes, arbitrary pixel font sizes, or random spacing values when a semantic token or theme utility exists in `app/globals.css`.
- Typography: **Zain** for headings, **Nunito Sans** for body copy (already loaded in `app/layout.tsx`).
- **Composite Typography Classes (Strict Rule):** ALWAYS use the official responsive `.type-*` utilities defined in `app/globals.css` instead of raw `text-[...]` / `leading-[...]` / `font-heading` / `font-body` combinations:
  - **Headings (`Zain`):** `type-display` (400), `type-h0` (800), `type-h1` (400), `type-h2` (400), `type-h3` (700), `type-h4` (700), `type-h5` (700), `type-h6` (700), `type-tagline` (700).
  - **Body (`Nunito Sans`):** `type-body-xl`, `type-body-lg`, `type-body-md`, `type-body-regular`, `type-body-sm`, `type-body-tiny` (default 400; compose with `font-medium`, `font-bold`, and `italic` for all 6 Figma Body weight/style variants).
- **Shadow Effect Tokens (Strict Rule):** ALWAYS use the official Figma shadow utilities defined in `app/globals.css` (`shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-sticky-cell`, `shadow-click-inner`) instead of raw `shadow-[...]` values or unmapped default Tailwind shadows.
- Build responsive layouts cleanly across Mobile, Tablet, and Desktop breakpoints.
- Use docs/webcopy.md for all page copy and docs/pricing-spec.md for booking calculator pricing.

## Layout & Widescreen Container
- Section backgrounds, banners, and the fixed Navbar bar span full viewport width (`w-full`).
- On screens wider than `1920px` (widescreen/ultrawide), constrain the inner content container of every component and section to `max-w-[1679px] mx-auto` so content stays centered instead of stretching edge-to-edge. *(Check `app/globals.css` first—if a container max-width token exists for `1679px`, use that token instead of an arbitrary value.)*

## Figma MCP Handoff Rules
- Always inspect linked Figma frames/component sets via the Figma MCP (`get_design_context`) to extract exact `min-width`, `max-width`, padding, gap, Hug/Fill, and Auto Layout constraints.
- If any Figma variable or token name differs from `app/globals.css`, always map it to the existing renamed semantic token in `app/globals.css` that matches its role and value—never invent new tokens or hardcode hex values.
- Ignore inconsistent or generic Figma layer names; output clean, semantic HTML (`<nav>`, `<section>`, `<button>`, etc.).
- When given a Figma Component Set link, combine its variants into a single responsive React component rather than creating separate files per variant.

## Assets & Media (`public/`)
- Always check the existing files inside `public/` before referencing an image, icon, or video path. Never invent placeholder URLs.
- Reuse shared assets from their single source of truth (e.g., testimonial portraits reused as Hero rating avatars, shared room background reused across banners, shared gallery photos reused on About Us).
- Use Next.js `<Image>` for photos (with `object-cover` and `object-top` for portraits) and `<picture>` for art-directed responsive hero images (`hero-desktop`, `hero-tablet`, `hero-mobile`).
- Brand Overview uses `<video>` with `autoPlay loop muted playsInline` and a poster image.

## Code-First Visual Elements
- Do NOT ask for exported image/SVG files for simple UI graphics. Build these in code:
  - Concentric corner rings (`components/ui/CornerCircles.tsx`) using CSS/inline SVG with semantic token variants (`mint`, `light`, `navy`).
  - The "5-star promise" circular badge, dark stat cards (`1,200+`, `85%`), rating pill card, and text-readability gradient overlays.

## Component Architecture
- `components/ui/` — Reusable primitives (`Button`, `ArrowButton`, `StatsCard`, `ServiceCard`, `HowItWorksCard`, `TabPill`, `CornerCircles`, `AverageRating`, `BrandLogo`, etc.).
  - **`<StatsCard />`:** Transparent feature/stat item (navy icon badge, `type-h6` title, `type-body-regular` description); supports `orientation?: 'responsive' | 'vertical' | 'horizontal'` (`responsive` switches horizontal on mobile to vertical on `md+`).
  - **`<ServiceCard />`:** Full-bleed `460px` service photo card (`rounded-8`, dark bottom scrim) with `title`, `tags`, `description`, `imageSrc`, `imageAlt`, `href`, optional `isExpanded`, and `onToggleExpand`; desktop uses a stretched full-card `<Link>`, while `< lg` uses a stretched toggle `<button>` + expanded-state top-right circular `ArrowUpRight` `<Link>`.
  - **`<HowItWorksCard />`:** White step card (`bg-surface-secondary`, `rounded-8`, `shadow-xs`, top-right `CornerCircles` `variant="light"`) with `stepNumber`, `stepLabel` (`{stepNumber} — {stepLabel}`), soft-mint icon badge (`bg-overlay-subtle-on-brand`), `type-h6` `title`, and `type-body-regular` `description`.
  - **`<TabPill />`:** Pill tab/toggle button (`label`, `isActive`, `onClick`, `role?: 'tab' | 'button'`, `ariaControls`, `className`) with inactive white/bordered surface + neutral gray dot and active navy surface (`bg-button-primary`) + white-ringed brand-mint dot (`bg-icon-brand`).
  - **`<AccordionItem />`:** Controlled FAQ accordion item (`question`, `answer`, `isOpen`, `onToggle`, optional `id`, `className`) with `type-h6` trigger + `Plus`/`Minus` icon, desktop-only 2px mint hover divider (`bg-border-brand-mint`), soft mint expanded card (`bg-surface-accent rounded-8`), and CSS grid-row answer reveal.
  - **`<AboutStatCard />`:** Dark slate navy metric card (`bg-surface-brand`, `rounded-12`, top-right `CornerCircles` `variant="navy"`) with `value` (`type-h0 text-text-accent-on-primary tabular-nums`), `label` (`type-body-lg font-bold text-text-on-primary`), and `description` (`type-body-regular text-text-secondary-on-primary`).
- **Buttons & CTAs (Strict Rule):** ALWAYS use `components/ui/Button.tsx` (`<Button />`) for standard text/inline-icon buttons and `components/ui/ArrowButton.tsx` (`<ArrowButton />`) for directional CTAs with a trailing square icon box instead of styling raw `<button>` or button-styled `<Link>` elements inline.
  - **`<Button />`:** Variants `primary` (default), `brand`, `secondary`, `tertiary`; sizes `lg` (48px), `md` (40px), `sm` (32px), `xs` (24px); supports `href`, `fullWidth`, `leftIcon`, `rightIcon`, and `getButtonClasses(...)` for non-interactive overlay clones.
  - **`<ArrowButton />`:** Variants `primary` (default), `brand`, `secondary`; sizes `lg` (48px), `md` (40px), `sm` (36px), `xs` (32px); defaults to Phosphor `ArrowRight` (override via `icon`), supports `href`, `fullWidth`, and `asDiv` + `inverted` for non-interactive spotlight overlay clones.
  - **`<IconButton />`:** Circular icon-only button (`rounded-full`, required `aria-label`, `children` or `icon`); variants `default` (bordered white), `on-primary` (light neutral), `primary` (navy), `tertiary` (subtle translucent on dark), `brand` (mint); sizes `lg` (44px, 24px icon), `md` (32px, 16px icon), `sm` (24px, 16px icon); native `disabled` muted state.
- `components/layout/` — Global shell (`Navbar`, `Footer`) mounted in `app/layout.tsx`.
- `components/sections/` — Landing page sections composed inside `app/page.tsx`.
- Keep components modular, accessible (semantic HTML, proper contrast, `alt` text), and strictly faithful to provided Figma screenshots.

## Motion & Animations (Deferred)
- Keep interactions minimal during initial layout builds (basic CSS hover/focus transitions only).
- Do NOT install Framer Motion, GSAP, or other animation libraries yet. A dedicated motion pass will be done later using `jakubkrehel/skills` (`/better-motion`).