# Issue 72 styling performance baseline

- **Baseline commit SHA:** `c6c73b1d3b8e980b0e54c33a1b2c9d8bf2f544f7`
- **Baseline captured:** 2026-09-13 (UTC)
- **Lighthouse:** `12.8.2` against `https://www.first-ticket.fyi` (baseline only; not re-run after Astryx)
- **Analyze:** Next.js 16.3.4 `experimental-analyze --output` (local `apps/web`)
- **Scope:** Performance category (deployed home + authenticated `/tickets`) plus first-load uncompressed JS from the analyzer. After-Astryx numbers are local analyze + CSS only.

## Results

Scores are Lighthouse Performance scores out of 100. Times are shown using Lighthouse's displayed values. These scores are the **pre-Astryx** deployed site (Tailwind + shadcn).

| Route      | Preset  | Performance |   FCP |    LCP |       TBT |   CLS | Speed Index |    TTI |   TTFB |
| ---------- | ------- | ----------: | ----: | -----: | --------: | ----: | ----------: | -----: | -----: |
| `/`        | Mobile  |      **26** | 5.2 s | 20.2 s | 33,740 ms |     0 |      28.5 s | 44.6 s |  70 ms |
| `/`        | Desktop |      **45** | 0.5 s |  2.8 s |  3,180 ms | 0.009 |       5.2 s | 13.6 s |  60 ms |
| `/tickets` | Mobile  |      **26** | 4.8 s | 17.3 s | 33,190 ms |     0 |      27.1 s | 44.1 s | 120 ms |
| `/tickets` | Desktop |      **32** | 1.4 s |  7.1 s |  9,390 ms | 0.001 |      14.8 s | 17.3 s |  80 ms |

The `/tickets` audits completed on the authenticated route and did not redirect to login.

## Reproduction

The commands below attach Lighthouse to the Chrome instance on port `9223`. A logged-in browser session is required for `/tickets`; `--disable-storage-reset` preserves that session during the run.

```sh
# Mobile preset (run once per URL)
 bunx --bun lighthouse@12.8.2 "https://www.first-ticket.fyi/" \\
   --port=9223 \\
   --only-categories=performance \\
   --output=json \\
   --output-path=/tmp/home-mobile.json \\
   --disable-storage-reset \\
   --quiet

 bunx --bun lighthouse@12.8.2 "https://www.first-ticket.fyi/tickets" \\
   --port=9223 \\
   --only-categories=performance \\
   --output=json \\
   --output-path=/tmp/tickets-mobile.json \\
   --disable-storage-reset \\
   --quiet

# Desktop preset (replace the URL/output path for each route)
 bunx --bun lighthouse@12.8.2 "https://www.first-ticket.fyi/" \\
   --port=9223 \\
   --preset=desktop \\
   --only-categories=performance \\
   --output=json \\
   --output-path=/tmp/home-desktop.json \\
   --disable-storage-reset \\
   --quiet

 bunx --bun lighthouse@12.8.2 "https://www.first-ticket.fyi/tickets" \\
   --port=9223 \\
   --preset=desktop \\
   --only-categories=performance \\
   --output=json \\
   --output-path=/tmp/tickets-desktop.json \\
   --disable-storage-reset \\
   --quiet
```

These are deployed-site measurements under Lighthouse's default throttling profiles and should be treated as a baseline rather than a lab-to-lab guarantee; repeat runs may vary with network and server conditions.

## Next.js analyze (first-load JS)

Uncompressed first-load JS from `apps/web/.next/diagnostics/route-bundle-stats.json` after:

```sh
cd apps/web
bun run next:analyze -- --output
```

Interactive UI: `bun run next:analyze` (no `--output`). Raw report: `apps/web/.next/diagnostics/analyze/` (gitignored).

### Baseline (2026-09-13, `c6c73b1`, Tailwind + shadcn)

Analyze completed in 2.1 min.

| Route                   | First-load JS (uncompressed) | Chunks |
| ----------------------- | ---------------------------: | -----: |
| `/`                     |     **880,038 B** (859.4 kB) |     19 |
| `/tickets`              |  **1,023,999 B** (1000.0 kB) |     24 |
| `/tickets/organisation` |                  1,023,999 B |     24 |
| `/tickets/[slug]/edit`  |                    945,896 B |     23 |
| `/tickets/[slug]`       |                    884,793 B |     23 |
| `/sign-in`              |                    840,969 B |     19 |
| `/_not-found`           |                    791,724 B |     16 |

Every route is ~774–1000 kB uncompressed JS on first load. That matches the Lighthouse TBT (~33 s mobile): the main thread is parsing/executing a ~1 MB client bundle, not waiting on TTFB.

### After Astryx + StyleX (2026-09-14, uncommitted working tree)

Same SHA as baseline (`c6c73b1`); numbers are from a dirty tree with Astryx + StyleX and Tailwind / shadcn removed from `apps/web/package.json`. Analyze completed in 2.6 min. Lighthouse was not re-run.

| Route                   |                  Before |                   After |                       Δ |  Chunks |
| ----------------------- | ----------------------: | ----------------------: | ----------------------: | ------: |
| `/`                     |    880,038 B (859.4 kB) | 1,055,034 B (1030.3 kB) | **+174,996 B (+19.9%)** | 19 → 23 |
| `/tickets`              | 1,023,999 B (1000.0 kB) | 1,158,101 B (1131.0 kB) | **+134,102 B (+13.1%)** | 24 → 28 |
| `/tickets/organisation` |             1,023,999 B |             1,158,101 B | **+134,102 B (+13.1%)** | 24 → 28 |
| `/tickets/[slug]/edit`  |               945,896 B | 1,107,613 B (1081.7 kB) | **+161,717 B (+17.1%)** | 23 → 27 |
| `/tickets/[slug]`       |               884,793 B | 1,084,233 B (1058.8 kB) | **+199,440 B (+22.5%)** | 23 → 28 |
| `/sign-in`              |               840,969 B | 1,026,658 B (1002.6 kB) | **+185,689 B (+22.1%)** | 19 → 21 |
| `/_not-found`           |               791,724 B |    953,916 B (931.6 kB) | **+162,192 B (+20.5%)** | 16 → 18 |

Compared routes average **+164,605 B (+18.3%)**. First-load floor rose from ~774–1000 kB to **954–1158 kB**. Extra ~4 chunks per route.

JS growth is mostly **used** client chrome, not a failed JS tree-shake: root `AppFrame` wraps a client Astryx `AppShell` (`'use client'` in dist), so Theme / TopNav / SideNav / MobileNav and their deps land on every first load. App imports stay on subpaths (`@astryxdesign/core/Button`, not the barrel), so unused components such as Chat / Carousel stay out of JS.

## After CSS (not in the 2026-09-13 baseline)

Production CSS from `apps/web/.next/static/chunks/*.css` after the 2026-09-14 analyze:

| File (build hash)   |           Raw |         Gzip | Role                               |
| ------------------- | ------------: | -----------: | ---------------------------------- |
| `3fwb5hbntlgqm.css` |     161,456 B |     28,542 B | Dist `astryx.css` (all components) |
| `1quzt6ro-uzxy.css` |      39,058 B |      6,928 B | reset + theme-neutral              |
| `3je-scjbyox_m.css` |       2,937 B |      1,068 B | cascade layers + leftovers         |
| **Total**           | **203,451 B** | **36,538 B** |                                    |

No `--tw-` in prod CSS. Tailwind is gone from this build. The 161 kB file matches `@astryxdesign/core/dist/astryx.css` (166,248 B on disk), whose header is `Astryx Pre-compiled StyleX CSS — all components`.

## Why CSS does not tree-shake

`apps/web/src/app/globals.css` uses the official prebuilt path:

```css
@import "@astryxdesign/core/reset.css";
@import "@astryxdesign/core/astryx.css";
@import "@astryxdesign/theme-neutral/theme.css";
```

That stylesheet is a static dump of every component. The bundler cannot drop unused rules from it.

`withStylexTurbopack` `include` is `src/**` only. Next resolves Astryx `"default"` → `dist/*.js`, not the `"source"` export, so StyleX never compiles library styles. Official used-only CSS (Astryx docs: ~⅓ of the full sheet) needs compiling `source` with `@astryxdesign/build` (Babel + PostCSS). Babel in Next disables SWC / `next/font`. `stylexswc` has no `astryx` vs `x` class-prefix split. An earlier Turbopack source-compile hit `stylex.defineVars` at runtime on RSC (`NavIcon`). Until source-compile works and `@import …/astryx.css` is removed, the all-components CSS is expected.

Expect Lighthouse TBT to stay in the same band (or worse) until first-load JS falls and Astryx CSS is source-compiled.
