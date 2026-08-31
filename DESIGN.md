---
name: OPS.RDCC.AI
description: The unified gateway to RDC Concrete's operations apps and AI tools
colors:
  ink: "oklch(0.19 0.002 90)"
  paper: "oklch(0.98 0.004 100)"
  surface: "oklch(1 0 0)"
  surface-muted: "oklch(0.95 0.004 100)"
  ink-60: "oklch(0.19 0.002 90 / 60%)"
  hairline: "oklch(0.19 0.002 90 / 10%)"
  hairline-input: "oklch(0.19 0.002 90 / 14%)"
  ring: "oklch(0.19 0.002 90 / 30%)"
  field-green: "oklch(0.5 0.14 149)"
  field-green-foreground: "oklch(0.98 0.01 149)"
  ledger-band: "oklch(0.19 0.005 95)"
  destructive: "oklch(0.577 0.245 27.325)"
  ink-dark: "oklch(0.16 0.004 90)"
  paper-dark: "oklch(0.96 0.002 100)"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Inter, ui-sans-serif, sans-serif"
    fontWeight: 800
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontWeight: 600
    letterSpacing: "0.2em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontWeight: 500
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.625rem"
  xl: "0.875rem"
  2xl: "1.125rem"
  3xl: "1.375rem"
  4xl: "1.625rem"
spacing:
  section-y: "6rem"
  section-y-lg: "6.5rem"
  container-x: "1.5rem"
  container-max: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "0 0.625rem"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  card-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  badge-live:
    backgroundColor: "transparent"
    textColor: "{colors.field-green}"
    rounded: "{rounded.4xl}"
---

# Design System: OPS.RDCC.AI

## Overview

**Creative North Star: "The Site Ledger"**

OPS.RDCC.AI reads like a construction site's logbook made digital: warm paper tone, hand-drawn line-art diagrams of real plant and delivery equipment, and monospace figures wherever a number is a measured fact rather than decoration. Nothing here is loud. The system earns trust the way a well-kept ledger does — through precision, restraint, and the confidence to leave most of the page empty.

The pairing does three jobs at once: heavy, geometric Plus Jakarta Sans headlines make a confident claim; quiet Inter carries the supporting detail; and JetBrains Mono marks anything measured — stats, step numbers, percentages — as data, not typography. Explicitly rejected: the generic dark-mode "AI startup" dashboard look (glassmorphism, purple/blue gradients, glowing accents). This is a paper-and-ink system that happens to run in a browser.

**Key Characteristics:**
- Warm cream paper background, near-black ink text — never pure white/black.
- A single green accent, used only where something is real: live status, active state, measured progress.
- Flat by design — depth comes from hairline borders and background-color steps, never shadows.
- Hand-drawn, single-weight line-art icons and diagrams instead of filled/glyph icon sets.
- Monospace numerals anywhere a figure is a fact (stats, step badges, percentages).

## Colors

A warm, near-monochrome ink-on-paper palette with exactly one accent color, used sparingly enough that its every appearance reads as a signal.

### Primary
- **Ink** (`oklch(0.19 0.002 90)` / dark mode text `oklch(0.96 0.002 100)`): primary text, headings, primary button fill. Doubles as `--primary` in light mode (buttons invert to ink-on-paper).

### Secondary
- **Field Green** (`oklch(0.5 0.14 149)`, ~#15803D): the system's only accent. Live-status dots, the active flow-diagram halo, links, progress-bar fill, stat highlight suffixes, hover borders on interactive cards.

### Neutral
- **Paper** (`oklch(0.98 0.004 100)`, warm cream): page background, light mode.
- **Surface** (`oklch(1 0 0)`, pure white): card/popover background — one step lighter than Paper so cards read as raised without a shadow.
- **Surface Muted** (`oklch(0.95 0.004 100)`): secondary buttons, muted chips, track backgrounds (e.g. progress-bar rail).
- **Ink 60%** (`oklch(0.19 0.002 90 / 60%)`): all secondary/muted body text — never a separate gray hex, always ink at reduced opacity so it stays coherent across light/dark.
- **Hairline** (`oklch(0.19 0.002 90 / 10%)`): every border, divider, and card outline.
- **Ledger Band** (`oklch(0.19 0.005 95)`, near-black warm charcoal): the one deliberately dark surface — the stats band — background only, never used for text or borders elsewhere.

### Named Rules
**The Earned Accent Rule.** Field Green appears only where it signals something true and current — a live badge, an active step, a measured percentage. It never fills backgrounds, never decorates idle UI, and never appears "just because." If removing the green wouldn't remove information, it shouldn't be there.

**The Ink-Alpha Rule.** There is no second gray. Every muted/secondary text color is Ink at reduced opacity (60%), and every border is Ink at 10%. This keeps light and dark mode in lockstep with one relationship instead of two palettes to maintain.

## Typography

**Display Font:** Plus Jakarta Sans (weight 800, with Inter/system-ui fallback)
**Body Font:** Inter (with system-ui, -apple-system fallback)
**Label/Mono Font:** JetBrains Mono (weights 400–600)

**Character:** A bold, geometric claim up top; quiet, highly legible detail underneath; and exact, tabular figures wherever a number is a fact. The three fonts never compete — each is assigned a single job.

### Hierarchy
- **Display** (800, `text-5xl`–`text-6xl`, tracking `-0.03em`): page/section H1s and H2s only. Always Plus Jakarta Sans.
- **Title** (600–700, `text-xl`–`text-2xl`): card and component titles (e.g. app name, feature titles).
- **Body** (400, `text-base`–`text-lg`): all paragraph copy. Ink at 100% for primary copy, Ink 60% for supporting copy.
- **Label** (600, `text-xs`, tracking `0.15em`–`0.2em`, uppercase): eyebrows ("FLOW", "WHY OPS.RDCC.AI"), stat labels, metric labels, nav links.
- **Mono/Data** (500–600, `text-xs`–`text-4xl` depending on context): step badge numerals (01–04), stat counters, percentages. Always JetBrains Mono — never the display or body font for a number that was measured.

### Named Rules
**The Measured-Number Rule.** Any number that represents a real, current measurement (uptime, user count, a percentage, a step index) is set in JetBrains Mono. Any number that is just prose ("one platform", "three principles") stays in Inter. The font itself tells the reader which numbers to trust as live data.

## Layout

A single centered container (`max-width: 72rem` / 1152px, `1.5rem` horizontal padding) runs the whole page — no full-bleed sections except the stats band and header, which still respect the same inner container. Sections stack vertically, each separated by a full-width hairline border, with generous vertical rhythm (`6rem`–`6.5rem` top/bottom padding per section) so the page never feels dense. The flow section breaks the single-column pattern with a two-column grid (step list / diagram) on desktop, collapsing to a single stacked column with per-step scroll triggers on mobile. Grids elsewhere (why-section rows, CTA cards, stat cells) go from 1 column on mobile to 3–4 on desktop, never more.

## Elevation & Depth

Flat by design — there are no drop shadows anywhere in the system. Depth is conveyed entirely through two devices: a one-step lighter background (Surface white sitting on Paper cream) for any card, and a 1px hairline border (Ink 10%) around it. The only "elevation" interaction is a 4px translateY lift on hover for CTA cards — motion substitutes for shadow as the depth cue.

### Named Rules
**The No-Shadow Rule.** If a surface needs to look "raised," give it a background-color step and a hairline border, not a box-shadow. The one exception is the flow-diagram's active-node halo, which is a stroked ring, not a shadow.

## Shapes

Corners are gently rounded, not sharp and not pill-shaped by default: a single `--radius` (0.625rem/10px) base scales to a `sm`–`4xl` ramp via `calc()`, so every rounded corner in the system stays proportionally related. Buttons and inputs sit at the small end of the ramp (`rounded-md`/`rounded-lg`); cards and the flow-diagram panel sit at the large end (`rounded-2xl`); the stats band and pill badges (Live indicator, "Get in touch") go fully or near-fully rounded. Borders are always 1px hairlines, never heavier, and there is no clipping/masking beyond simple `overflow-hidden` on rounded containers.

## Components

### Buttons
- **Shape:** `rounded-lg` (10px) for most buttons; fully rounded (`rounded-full`-equivalent large radius) for the "Get in touch" pill CTA specifically.
- **Primary:** Ink background, Paper text — inverts the page's own ink/paper relationship. No accent color on primary buttons.
- **Outline:** Paper background, hairline border, Ink text — used for the CTA pill and disabled carousel arrows.
- **Hover / Focus:** primary darkens slightly (`/80` opacity mix); outline gets a muted background fill; focus shows a soft ring (Ink 30% α) plus a 1px border-color shift. No transform on ordinary buttons (the lift is reserved for cards).
- **Ghost:** transparent, text-only, used for header nav/theme-toggle icons; hover adds a muted background.

### Chips / Badges
- **Style:** transparent background, Field Green text and 30%-alpha Field Green border, fully rounded, with a small solid green dot glyph before the label — used exclusively for the "Live" status badge.
- **State:** static; there is no "unselected" variant because the badge only ever represents a true live state.

### Cards / Containers
- **Corner Style:** `rounded-xl`–`rounded-2xl` (14–18px).
- **Background:** Surface (white) on Paper (cream) page background.
- **Shadow Strategy:** none — see Elevation & Depth. Depth is the white-on-cream background step plus the hairline border.
- **Border:** 1px hairline (Ink 10%) on every card; active/selected state (e.g. the current flow step) swaps the border to Field Green at 30% alpha and tints the fill with Field Green at ~10%.
- **Internal Padding:** `1.5rem`–`2rem` depending on card size.

### Inputs / Fields
- **Style:** transparent background, 1px hairline border, `rounded-md`, standard text size.
- **Focus:** border shifts to the ring color and a soft outer ring (3px, Ink 30% α) appears — no glow, no color change beyond the neutral ring.
- **Error / Disabled:** destructive state uses the reserved destructive red border/ring; disabled controls drop to 50% opacity with pointer-events removed.

### Navigation
- **Style:** uppercase, tracked (`0.2em`) label-weight links, Ink 60% at rest, full Ink on hover/active. The header itself is a translucent Paper bar with backdrop blur and a hairline bottom border, fixed to the viewport top.
- **Mobile:** nav collapses behind a menu toggle; the mobile panel repeats the same label styling in a stacked list below a hairline divider.

### Flow Diagram (signature component)
A hand-drawn canvas illustration (not SVG/icon-font) depicting the operational chain — batching plant → transit mixer → delivery site → dashboard — as four line-art nodes connected by a marching dashed line. The step currently active in the adjoining list gets a stroked Field Green halo ring; scrolling pins the section and scrubs progress through the four nodes, filling the connecting hairline between completed steps in Field Green. This is the system's one moment of real motion and its clearest expression of "The Site Ledger": a literal, factual diagram of how a job moves through the business, not an abstract hero graphic.

## Do's and Don'ts

### Do:
- **Do** keep Field Green reserved for live/active/measured signals only (The Earned Accent Rule).
- **Do** set every muted text color as Ink at 60% opacity and every border as Ink at 10% opacity — never introduce a second gray (The Ink-Alpha Rule).
- **Do** use JetBrains Mono for any number that is a real, current measurement (The Measured-Number Rule).
- **Do** convey depth with a background-color step + hairline border, never a box-shadow (The No-Shadow Rule).
- **Do** use hand-drawn, single-weight line-art (stroke, no fill) for any new icon or diagram, matching the existing flow/CTA illustrations.

### Don't:
- **Don't** introduce drop shadows, glassmorphism, or glow effects anywhere — this is explicitly not the dark-mode SaaS dashboard aesthetic.
- **Don't** use purple/blue gradients or a second accent color; the system has exactly one accent.
- **Don't** set a measured figure (a stat, a percentage, a step number) in Inter or Plus Jakarta Sans — it belongs in JetBrains Mono.
- **Don't** invent new ecosystem apps, customer logos, or testimonials to fill out a section — see PRODUCT.md's Evidence on Hand.
