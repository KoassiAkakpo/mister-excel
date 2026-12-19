# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

MisterExcel ("L'atelier des fonctions Excel") is a bilingual (FR/EN) reference and learning app for Excel's worksheet functions (538), with interactive sandboxes where learners type real formulas. Single-page app: Vite + React 19 + TypeScript + React Router 8 + Tailwind CSS v4 + Zustand. Deployed on Netlify (`netlify.toml`: builds `dist/`, rewrites every URL to `index.html`).

## Commands

```sh
npm run dev       # dev server
npm run build     # tsc -b (type check) + vite build → dist/
npm run preview   # serve dist/ locally
npm test          # vitest run (formula engine tests)
npx vitest run src/engine/engine.test.ts -t "séparateur"   # one file / one test by name
npm run lint      # oxlint
```

## Architecture

- `src/data/`: content only, typed by `src/data/types.ts`. Bilingual text is always a `Bi` tuple `[fr, en]`, read with `pick()` from `useT()`.
  - `functions.ts`: `FUNCTIONS_RAW`, one function per line `cat|NOM_FR|EN_NAME|level|descFR|descEN`. The English name is the unique ID everywhere (URLs, favorites, `CURATED`, `PATHS`, `PLAYGROUNDS`, `POPULAR`).
  - `curated.ts`: hand-written sheets (39). Functions without one get a sheet generated from `generic.ts` by `sheetOf()` in `src/lib/functions.ts`.
  - `playgrounds.ts`: sandbox definitions (`SUMIF`, `COUNTIF`, `IF`, `SUMIFS`, `VLOOKUP`, `XLOOKUP`, `MATCH`, `INDEX`). `mustUse` may list several functions (INDEX + MATCH): all are required. The expected answer of a challenge is recomputed by running `solution` on the current sheet, so learners may edit cells freely. `probes` lists other cell values the formula must also get right (e.g. `{ B2: 10 }` for a threshold; a probe may also expect an error, such as #N/A for a missing VLOOKUP code): add them whenever a wrong formula could hit the right result by chance, especially when the answer is a short text. A failing probe is shown to the learner as a counter-example. `src/data/playgrounds.test.ts` replays every challenge and its probes in both languages. A new sandbox must also be added to `PLAYGROUND_IDS` in `playgroundIds.ts` (the library cards' "Interactif" badge reads that small list so the home page doesn't load every challenge); a test keeps the two in sync.
  - `tracks.ts`: practice paths (`/parcours/:id`), an ordered list of steps, each one a function with a sandbox; a step is done when the function is practiced (no separate progress is stored). A function page opened with `?parcours=<id>` shows the step banner above the sandbox, scrolls to it, and links to the next step once practiced (`src/components/TrackParts.tsx`, state in `src/lib/tracks.ts`). `paths.ts` holds the older discovery paths, which only count opened sheets.
  - `errors.ts`: the error decoder's content, one entry per Excel error (#N/A … #####). A case with `formula`/`fix` is computed live by the engine on `DEMO_ROWS`; `errors.test.ts` checks that `formula` gives that entry's error and `fix` gives a value, in both languages. Cases the engine can't reproduce (deleted columns, #SPILL!…) have no formula.
- `src/lib/decode.ts`: `diagnose(input, lang)` finds error codes in pasted text (FR or EN, `#` optional) and checks a formula without its data: syntax, unknown names, VLOOKUP without FALSE, MATCH without 0, a function written in the other language (the engine accepts both, Excel doesn't). `localizeRefs` first strips sheet names and turns whole columns into a local range, since the engine doesn't read them.
- `src/lib/functions.ts` builds `ENTRIES` / `BY_EN` and the formula helpers (`formulaOf`, `specFormula`). FR syntax uses `;` between arguments and `,` for decimals, EN uses `,` and `.`; `SPEC` examples are written with `;` and `.` and converted per language.
- `src/engine/`: a hand-written Excel formula engine with no React dependency. `createEngine(lang)` (memoized per language) returns `run(src, sheet)` → `{kind: "blank" | "syntax" | "error" | "value"}`. The language sets the separators and the learner-facing messages; function names are accepted in both languages. `SynErr.incomplete` marks a formula that is just unfinished (shown as "…" while typing). Implemented functions live in the `FX` table inside `makeEngine`: add entries there before writing a playground for a new function. Single-cell refs evaluate to 1×1 ranges, like Excel. `highlight.ts` holds the tolerant helpers for the formula bar (range colors, argument under the caret, click-to-insert). `translate.ts` translates whole formulas FR ↔ EN (function names, `;`/`,`, decimal comma, VRAI/FAUX, error codes), never touching quoted text, quoted sheet names or references, and returns notes (unknown or ambiguous names, array constants, TEXT format codes); `detectLang` guesses the source language.
- `src/playground/`: `Playground` (challenges, checking, progress), `FormulaBar` (a transparent `<input>` over a colored mirror div; both use the `.formula-text` class in `index.css` and must keep identical metrics or the caret drifts), `Sheet` (editable grid; while the formula bar is focused after `= ( ;` etc., clicking or dragging on cells inserts a reference). Per-visit state lives in the non-persisted `useSessions` store.
- `src/store.ts`: `useApp` is persisted in localStorage under `misterexcel` (lang, favs, seen, solved challenges). A function counts as practiced when all its non-bonus challenges are solved (`playground/progress.ts`).
- `src/i18n/`: `strings.ts` holds UI strings (`pg_*` keys are the sandbox's), `{x}` placeholders filled by `t(key, vars)`. Keep `fr` and `en` in sync: `en` is typed against `fr`'s keys.
- Loading: only the library (home) is in the main bundle. Every other page is a `lazyPage()` (`src/lib/lazyPage.ts`), shown through a `Suspense` in `Layout` and preloaded when the browser is idle. If a page's file is gone (Netlify keeps only the latest deploy's assets), the page reloads once, then shows `PageError`. `node_modules` go to a separate `vendor` chunk (`vite.config.ts`) so they stay cached across deploys. Keep heavy data (challenges, engine, tracks) out of modules the home page imports (`Layout`, `Sidebar`, `Topbar`, `LibraryPage`, `FunctionCard`, `lib/functions`): a page that needs a breadcrumb title sets it with `useUi.setCrumb` instead of the Topbar importing its data.
- Routing (`src/router.tsx`, paths in `src/lib/routes.ts`): `/`, `/fonctions/:en`, `/favoris`, `/parcours`, `/parcours/:id` (practice path; `#bilan` scrolls to its comparison table), `/traducteur` (formula and forced source language in `?f=` and `?from=`, so a translation can be shared as a link), `/erreurs` (decoder input in `?q=`, chosen error in `?e=`; sandbox error feedback links there). Library filters (`cat`, `level`, `q`, `sort`, `page`) live in the URL search params. `Layout` redirects the old static-site URLs (`#/SUMIF`, `#/fav`, `#/paths`) and handles Ctrl/⌘+K.

## Gotchas

- The French function names in `functions.ts` were audited in December 2026 against Microsoft's French help pages (`support.microsoft.com/fr-fr/excel/functions/<name>-function`, the h1 and the syntax line) and excel-translator.de (generated from Excel itself). Microsoft's French alphabetical list is partly machine-translated: don't trust it. Some real names look wrong but are right: MIRR is `TRIM`, VARP is `VAR.P` and VAR.P is `VAR.P.N`, MAXIFS/MINIFS are `MAX.SI`/`MIN.SI`, REGEX* and DETECTLANGUAGE keep their English names. So a few names exist in both languages with different meanings (TRIM, VAR.P): the engine and the translator always resolve a name in the source language first. The `heritage` category (old XLM macro functions) was not verified. `DDB2` and `IMTANH`, which are not real Excel functions, were removed.

- `setSearchParams` must keep `flushSync: true` (which needs `RouterProvider` from `react-router/dom`): without it, React Router applies URL updates in a transition and fast typing in the controlled search box loses characters.
- Monospace text has ligatures disabled (`index.css`): JetBrains Mono would otherwise draw `>=` as `≥`, which learners can't type in Excel.
- The function count shown in the UI is computed from `ENTRIES.length` (`{n}` in strings): never hardcode it.
- Content and comments are written in French.
