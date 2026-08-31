# RDC Operations

SvelteKit dashboard for RDC's internal operations (OPS.RDCC.AI). Chosen over React for near-zero FCP, tiny bundles, and flawless client nav.

## Stack

- **Runtime/package manager: Bun, exclusively.** Never suggest or run `npm`/`npx`/`yarn`/`pnpm` — use `bun`/`bunx`. If a tool's docs only show `npx x`, run `bunx x`.
- **Framework:** SvelteKit + TypeScript, Svelte 5 runes (`$state`, `$props`, `$bindable`, `$derived`) — not the Svelte 4 `export let` / stores style.
- **Styling:** Tailwind CSS v4 (CSS-first config, no `tailwind.config.js` — theme tokens live in `src/routes/layout.css` under `@theme inline`).
- **UI components:** shadcn-svelte (on Bits UI headless primitives). Components live in `src/lib/components/ui/*` — treat these as vendored, don't hand-edit their internals; re-add via CLI to update instead.
- **Icons:** Lucide Svelte (`@lucide/svelte`, the package shadcn-svelte's CLI wires up — not the older `lucide-svelte`, which is also installed but redundant; prefer `@lucide/svelte` for new code).
- **Testing:** Vitest (unit + component, browser-mode via Playwright provider) + Playwright (e2e, `/demo/playwright`).

## shadcn-svelte CLI gotcha

`bunx shadcn-svelte@latest init` is interactive-only in this environment (raw-mode TUI prompt for a design-system "preset" that this Bash tool can't drive) — it will hang. Do not re-run `init`. To add a new component: `bunx shadcn-svelte@latest add <name> --yes --overwrite`, which works non-interactively as long as `components.json` already exists (it does). If `components.json` is ever missing, hand-write it rather than running `init` — schema is in `components.json`'s existing content.

## Theme

`src/routes/layout.css` holds a hand-written dark-first theme (not stock shadcn zinc) — OKLCH tokens, green-accented primary, plus a `glass` `@utility` (backdrop-blur card surface) for the glassmorphic look the design calls for. Radius scale (`--radius-sm/md/lg/xl/2xl/3xl/4xl`) is derived from a single `--radius` via `calc()`, matching what shadcn-svelte's own components expect — don't hardcode radii in component classes.

## Directory conventions

- `src/lib/components/ui/` — shadcn-svelte primitives (vendored, CLI-managed).
- `src/lib/components/` — app-specific composed components (dashboard sections, cards, etc.) go directly here, one `.svelte` file per logical section.
- `src/routes/` — file-based routes; keep route files thin, push markup/logic into `src/lib/components/`.

## Design source

`OPS RDCC AI v2.html` at the repo root is a self-unpacking bundled artifact export (base64-packed, not readable statically) — the visual reference for the dashboard being rebuilt in Svelte. Open it in a browser / use browser tooling to inspect the rendered design rather than reading the file as text.

## Legacy files

`index.html`, `Dockerfile`, `docker-compose.yml`, `nginx.conf`, `deploy.sh` at the repo root predate the SvelteKit app (a static nginx-served homepage). These need reconciling with the new SvelteKit build/deploy path — don't assume they're current until that's done.
