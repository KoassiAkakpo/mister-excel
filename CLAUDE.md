# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

MisterExcel ("L'atelier des fonctions Excel") is a bilingual (FR/EN) reference and learning app for Excel's 540 functions. It is a plain static site: `index.html`, `styles.css`, `data.js`, `playground.js`, `app.js`. No build step, no package manager, no framework, no test suite.

## Running

Open `index.html` directly in a browser, or serve the folder (e.g. `python3 -m http.server`) and open it. There is nothing to compile or lint. Verify changes by loading the page and checking the browser console.

## Architecture

Three classic `<script>` tags, loaded in order: `data.js` (global constants), `playground.js` (interactive sandbox), `app.js` (the app, which boots at the end of the file). `playground.js` loads before `app.js` so its functions exist at boot, which means it must only touch `app.js` globals (`lang`, `ENTRIES`, `BY_EN`, `esc`, `toast`) inside functions, never at top level. Everything lives in the global scope (no modules), and inline `onclick="..."` handlers in generated HTML call top-level functions like `openDetail`, `setCat`, `toggleFav`, `goPage`. Renaming any of those functions means updating the HTML template strings too.

### Data (`data.js`)

- `CATS`: category key → FR/EN label plus text and background colors. Category keys (`maths`, `logique`, `recherche`, ...) are used everywhere as lookup keys.
- `BULK_RAW`: a template string with one function per line, pipe-separated: `cat|NOM_FR|EN_NAME|level(1-3)|descFR|descEN`. This is the source of truth for the 540 entries. The English name is the unique ID used in URLs, favorites, `CURATED`, `POP` and `PATHS`.
- `CURATED`: hand-written rich sheets keyed by English name. Bilingual fields are stored as parallel arrays, FR first then EN:
  - `d: [descFr, descEn]`
  - `args: [[nameFr, nameEn, roleFr, roleEn, required?], ...]`
  - `ex: [[titleFr, titleEn, formulaFr, formulaEn, explFr, explEn], ...]`
  - `adv`: same shape as one `ex` item
  - `tips` / `pit`: `[[fr, en], ...]`
- `PLAYGROUNDS`: interactive sandboxes keyed by English name (only `SUMIF` so far). `rows` is the sheet from row 1 (text cells may be `[fr, en]`), `result` is the cell holding the learner's formula, and each challenge has `q`, `hint`, `sol` (`[fr, en]` formulas), `fn` (function the answer must use) and optional `bonus`. The expected answer is recomputed by evaluating `sol` on the current data, so learners can edit cells freely.
- `PATHS`: guided learning paths, each with `f`: an ordered list of English function names. `PATHS[0]`'s first 5 drive the sidebar "daily" progress card.

### App (`app.js`)

- `ENTRIES` is built by parsing `BULK_RAW`; `BY_EN` indexes it by English name; each entry gets `cur` = its `CURATED` sheet or `null`.
- Non-curated functions get generated content: `specFormula` builds an example formula (from the `SPEC` overrides, `NOARG`, or a per-category default argument), and `detailData` fills args/tips/pitfalls from the per-category `ARG_GEN`, `ADVICE` and `PIT` tables.
- FR vs EN formula syntax: French formulas use `;` as argument separator and `,` as decimal separator; English uses `,` and `.`. `specFormula` converts between them, and curated examples store both versions explicitly. Keep this convention when adding formulas.
- UI strings live in `UI.fr` / `UI.en`, read through `t(key)` (falls back to FR). Static markup in `index.html` uses `data-i18n="key"`, applied by `applyStatic()`.
- State is module-level `let` variables (`lang`, `view`, `catFilter`, `levelFilter`, `query`, `sortBy`, `page`, `detailEn`). Views are `library | fav | paths | detail`; `renderMain()` re-renders sidebar pieces and the active view into `#viewRoot` via `innerHTML`. Filter/search/sort changes call `updateGrid()` only, so the search input keeps focus.
- Persistence is `localStorage`: `mx_lang`, `mx_favs`, `mx_seen` (functions opened, which drives path progress). Routing uses `location.hash` (`#/`, `#/fav`, `#/paths`, `#/<EN_NAME>`) with `replaceState`.
- Popularity sort uses the hardcoded `POP` list; everything else falls back to `BULK_RAW` order.
- Always pass user-visible data through `esc()` when interpolating into HTML.

### Sandbox (`playground.js`)

- A small hand-written formula engine, no dependency: `pgLex` → `pgParse` (recursive descent to an AST) → `pgEval`. `pgRun(src, ctx)` returns `{kind: "blank" | "syntax" | "error" | "value"}`. Syntax problems throw `SynErr` (with `incomplete` when the formula is just unfinished), Excel errors throw `XlErr` with a code (`NAME`, `VALUE`, `DIV0`, `REF`, `SOON` for known-but-unimplemented functions) and a learner-friendly message.
- Parsing follows the current `lang`: `;` and decimal `,` in FR, `,` and `.` in EN; using the other separator is a deliberate, explained error. Function names are accepted in both languages (`fnLookup`).
- Implemented functions live in the `FX` table (`{min, max, f, lazy?}`); add entries there to support new playgrounds. Single-cell refs evaluate to 1×1 ranges, like Excel (so `SUMIF(A2:A9;"x";C2)` resizes `C2`). Criteria (`">1000"`, `"<>Paris"`, `"C*"`) are handled by `critOf`.
- The formula bar is a transparent `<input>` over a `.pg-mirror` div that shows the same text colored. Both must keep identical font metrics (ligatures disabled) or the caret drifts. Referenced ranges get the same color in the bar and in the grid.
- Progress is stored in `localStorage` `mx_practice` (`{EN_NAME: [solved challenge indexes]}`); a function is "practiced" when all non-bonus challenges are solved. Per-session state (current challenge, formula, edited cells) lives in `PG_STATE`.
- UI strings for the sandbox are in `PG_UI` (read with `pt` / `ptf`), not in `UI`, because `UI` doesn't exist yet when `playground.js` loads.

## Gotchas

- Changing only the URL hash doesn't re-render: there is no `hashchange` listener, the hash is read once at boot.

- The "540" count is hardcoded in several `UI` strings and in `index.html`'s `#navCount` default. Only `#navCount` is updated dynamically from `ENTRIES.length`; update the strings if the number of functions changes.
- Any name referenced in `CURATED`, `POP`, `PATHS`, `PLAYGROUNDS`, `SPEC` or the hero (`openDetail('SUMIF')`) must exist as an English name in `BULK_RAW`, otherwise `BY_EN[k]` is undefined and rendering breaks (e.g. `renderPaths` dereferences it directly).
- Content and code comments are written in French; keep UI copy bilingual and in sync between `fr` and `en`.
