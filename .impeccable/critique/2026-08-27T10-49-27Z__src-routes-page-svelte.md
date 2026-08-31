---
target: src/routes/+page.svelte (homepage)
total_score: 19
max_score: 24
na_heuristics: 5,7,9,10
p0_count: 1
p1_count: 1
timestamp: 2026-08-27T10-49-27Z
slug: src-routes-page-svelte
---
Method: dual-agent (A: design-review sub-agent · B: detector+browser sub-agent)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Live badge + scroll-scrubbed flow progress are clear |
| 2 | Match System / Real World | 4 | Literal plant→mixer→site→dashboard diagram is excellent |
| 3 | User Control and Freedom | 3 | Carousel prev/next arrows permanently disabled, no explanation |
| 4 | Consistency and Standards | 2 | Hardcoded `white`/`black` breaks the documented Ink-Alpha token system |
| 5 | Error Prevention | n/a | No destructive actions on this page |
| 6 | Recognition Rather Than Recall | 4 | Solid |
| 7 | Flexibility and Efficiency | n/a | Landing page, no power-user paths |
| 8 | Aesthetic and Minimalist Design | 3 | Generally restrained, dented by off-token colors |
| 9 | Error Recovery | n/a | No meaningful failure states surfaced yet |
| 10 | Help and Documentation | n/a | Not applicable to a marketing/gateway page |
| **Total** | | **19/24** | **Good (79%)** |

## Design Specificity Verdict

**LLM assessment:** Mostly authored for RDC specifically — the flow diagram (batching plant → transit mixer → delivery site → dashboard) and RDC NOVA's real metrics are genuinely concrete-specific and well grounded; nobody else could ship that diagram unchanged. The weak spot is `cta-section.svelte`'s three "offerings" (Process digitisation / AI implementation / Custom software) — generic dev-agency boilerplate copy with no attestation in PRODUCT.md's Evidence on Hand, which explicitly warns against fabricating capabilities.

**Deterministic scan:** `detect.mjs` ran in degraded mode (HTML parser modules unavailable, regex-only fallback — custom properties and computed contrast were NOT evaluated). It surfaced exactly one finding: `overused-font` flagging Inter in `layout.css:1`. This is very likely a **false positive** — DESIGN.md documents Inter as one deliberate leg of a three-font system (Plus Jakarta Sans / Inter / JetBrains Mono), not a lazy single-font default. Because the detector was degraded, it produced **zero** color-token findings — it could not see the real violations below; those came from the browser-evidence pass instead.

**Visual overlays:** No live injected overlay in this run (mutation/injection wasn't exercised); Assessment B instead ran a computed-style extraction script directly in a fresh tab plus full-page screenshots at 1440px and 390px, in both light and dark mode (toggled via the theme button). No console errors in either mode.

## Overall Impression

The system's token discipline is unusually good for a first pass — the canvas flow-diagram sources every color via `getComputedStyle` against the real CSS variables, and the root `--muted-foreground`/`--border` tokens correctly implement the Ink-Alpha Rule. The biggest gap is that this discipline doesn't reach `stats-section.svelte`, the one component that should be showing off the system's confidence with real data — instead it drops to raw `white`/`black` Tailwind utilities, which is exactly the "second gray" DESIGN.md was written to prevent. The single biggest opportunity: close that one file's token gap and the system reads as fully authored, not "mostly."

## What's Working

- **The flow diagram is the system's best work.** `flow-section.svelte` pulls every stroke/fill color from `getComputedStyle(document.documentElement)` — zero hardcoded hex anywhere in a hand-drawn canvas illustration. This is the clearest expression of "The Site Ledger" and both assessments called it out independently.
- **The Live badge and application metrics match the documented spec closely** — transparent background, green/30 border, green dot, exactly as `badge-live` in DESIGN.md's component table describes.
- **Root token architecture is textbook.** `--muted-foreground` and `--border` are correctly defined as Ink-at-opacity rather than a second named gray, which is the actual mechanism the Ink-Alpha Rule depends on.

## Priority Issues

**[P0] Hardcoded `white`/`black` breaks the Ink-Alpha Rule**
- **What:** `src/lib/components/stats-section.svelte:21` sets the stat numerals themselves (the "1", "500+", "99.9%" figures) in flat `text-white`; line 33 sets the stat captions in `text-white/50`. Confirmed present in both light and dark mode by direct browser computed-style extraction.
- **Why it matters:** DESIGN.md's Ink-Alpha Rule exists specifically to ban a second, undocumented gray/white outside the Ink-at-opacity relationship — "if a value doesn't come from Ink or Field Green, it doesn't belong." This is the system's flagship stats band, and it's the one place that breaks its own rule, on the numbers meant to prove credibility.
- **Fix:** Introduce a themed pair (e.g. `--stats-bg-foreground` / `--stats-bg-foreground-muted`, or reuse `--card-foreground`/`--muted-foreground` inverted for the dark band) and swap both classes to reference it, so the band tracks the theme system instead of sitting outside it.
- **Suggested command:** `/impeccable polish`

**[P1] Measured percentages aren't set in JetBrains Mono**
- **What:** `src/lib/components/applications-section.svelte:86` — the Knowledge Grounding / Response Quality / Citation Support / Query Resolution / Trace Visibility percentages render in the body font (`font-semibold`), not `font-mono`.
- **Why it matters:** These are literally the most "measured" numbers on the entire page, and the Measured-Number Rule exists precisely so a reader can visually distinguish a real metric from a decorative one. Skipping mono here is the one place the rule is needed most.
- **Fix:** Add `font-mono` to that span.
- **Suggested command:** `/impeccable typeset`

**[P2] Earned Accent Rule violation on a static list**
- **What:** `src/lib/components/why-section.svelte:42` — the `01/02/03` numerals for "Unified platform / AI-powered / Built for speed" are colored `text-green`, but this is a static enumerated list, not a live/active/measured signal.
- **Why it matters:** DESIGN.md is explicit: "if removing the green wouldn't remove information, it shouldn't be there." Every extra idle use of green dilutes what green means everywhere else (the Live badge, the flow diagram's active-step halo).
- **Fix:** Set these numerals to `text-muted-foreground` (matching the flow-section's inactive step-badge treatment) and reserve green strictly for the Live badge and the flow diagram's active halo.
- **Suggested command:** `/impeccable polish`

**[P2] Generic CTA copy undercuts design specificity**
- **What:** `src/lib/components/cta-section.svelte`'s three "offerings" — Process digitisation, AI implementation, Custom software — read as templated agency boilerplate, unlike everything else on the page, and are not attested anywhere in PRODUCT.md's Evidence on Hand (which explicitly warns against fabricating capabilities).
- **Why it matters:** This section sits right before the "Get in touch" ask — the exact spot where a generic-feeling page loses the trust the rest of the site worked to build.
- **Fix:** Confirm with RDC whether these are real service lines; if so, make the copy as literal/specific as the flow diagram (name actual deliverables); if not, consider replacing the section with something grounded in the ecosystem-growth story PRODUCT.md already documents.
- **Suggested command:** `/impeccable clarify`

**[P3] Dead carousel controls**
- **What:** `src/lib/components/applications-section.svelte:38-57` — prev/next arrows are permanently `disabled` with no visible explanation.
- **Why it matters:** A stress-testing visitor will click a normal-looking button that silently does nothing. PRODUCT.md confirms more apps are coming, so this is presumably provisioned for future growth, but right now it just looks broken.
- **Fix:** Hide the controls until there are ≥2 applications, or add a tooltip/aria-description ("More applications coming soon").
- **Suggested command:** `/impeccable polish`

## Persona Red Flags

**Jordan (Confused First-Timer):** Lands on the hero and sees "RDC Operations Intelligence" with no immediate cue that RDC NOVA is the *only* live app until scrolling all the way to Applications — a hero-level anchor or hint would shorten that gap.

**Riley (Deliberate Stress Tester):** Will click the visibly-styled but permanently-disabled carousel arrows (P3) expecting something to happen, and will hover the CTA "offerings" cards looking for depth (a link, a modal) that isn't there — generic-feeling copy invites exactly this kind of poking.

**Casey (Distracted Mobile User):** The flow section's scroll-pin/scrub interaction is the highest-risk element on mobile (long pinned scroll distance, canvas DPR scaling) — worth a dedicated device pass to confirm it doesn't feel like the page "got stuck" on a small screen.

## Minor Observations

- `layout.css:44-48` defines four chart tokens (`--chart-2` blue, `--chart-3` amber, `--chart-4` purple, `--chart-5` red) that are unreferenced anywhere in `src/`. DESIGN.md commits to exactly one accent color — dead tokens invite a future contributor to reach for one and accidentally introduce a second accent. Delete them or comment them as reserved shadcn-scaffold leftovers.
- Vendored shadcn primitives still carry a few shadow remnants from the unmodified upstream templates (`dropdown-menu-sub-content.svelte` uses `shadow-lg`; `cta-section.svelte`'s input uses `shadow-xs`) — low priority given they're subtle, but worth a pass since DESIGN.md's No-Shadow Rule is otherwise followed everywhere else.
- `src/lib/components/ui/dialog/dialog-overlay.svelte:15` and `sheet-overlay.svelte:15` use `bg-black/10` for the modal scrim — technically outside the documented token set, but a conventional, largely theme-agnostic pattern for overlay dimming; lower priority than the `stats-section.svelte` hits since there's no natural token alternative for a translucent scrim.
- `demo/+page.svelte` and `demo/playwright/+page.svelte` are trivial scaffold stubs, not user-facing — confirm they're excluded from the production build/sitemap.
- The detector ran in degraded (regex-only) mode this session — treat its single finding as low-confidence and lean on the browser-evidence pass for color-accuracy conclusions.

## Questions to Consider

- Is "Process digitisation / AI implementation / Custom software" a real RDC service menu, or should it be replaced with something as literal as the flow diagram?
- Should the stats band's foreground colors become their own documented token pair rather than living as undocumented `white` utility classes?
- With only one live app, does the disabled carousel read as "more coming soon" or just "broken" to a first-time visitor?
