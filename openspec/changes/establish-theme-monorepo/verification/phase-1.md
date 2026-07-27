# Phase 1 Verification — Workspace And Shared Core

**Status:** Awaiting human approval

## Scope

- Private pnpm + TypeScript monorepo root with `packages/core` and `packages/vscode`
  directories, shared `tsconfig.base.json`, and pnpm-only root scripts (no task
  orchestrator).
- Pinned, workspace-local toolchain on Node 24 / pnpm 11: TypeScript 6.0.3
  (`target`/`lib` es2023), Vitest 4.1.10 (+ Vite 8.1.5 peer), Oxlint 1.76.0 for linting,
  Oxfmt 0.61.0 for formatting, @types/node 26.1.2.
- Engineering rules documented in `docs/engineering.md` (DRY, KISS, single
  responsibility, dependency direction, toolchain policy).
- Private `@onedark-vivid-nights/core` package: typed exports, zero runtime
  dependencies, zero platform dependencies.
- Deeply immutable platform-neutral contract: surfaces, boundaries, content, syntax,
  interaction, diagnostics, version control, and terminal (foreground, background,
  cursor, selection, all sixteen ANSI colors). `#7f848e` is the only comment color;
  the retired `#777e89` shade does not exist anywhere.
- Core validation (`validateTheme` / `assertValidTheme`) plus 93 tests covering exact
  approved colors, RGB/RGBA formats, role completeness (no missing or unexpected
  roles), nested immutability, single-theme cardinality, and absence of platform
  identifiers or style directives.
- Project MIT `LICENSE`, `NOTICE.md`, and `docs/provenance.md` covering Atom One Dark
  and Binaryify One Dark Pro attribution, independent branding, and the old
  repository's color-reference-only role.

## Changed files

Root: `package.json` (rewritten as private workspace), `pnpm-workspace.yaml`,
`pnpm-lock.yaml`, `tsconfig.base.json`, `.gitignore`, `.oxlintrc.json`, `.oxfmtrc.json`,
`LICENSE`, `NOTICE.md`, `docs/engineering.md`, `docs/provenance.md`.

`packages/core/`: `package.json`, `tsconfig.json`, `tsconfig.build.json`,
`src/{freeze,color,palette,surfaces,content,syntax,interaction,diagnostics,version-control,terminal,theme,walk,validate,index}.ts`,
`test/{palette,format,immutability,cardinality,boundary,validate}.test.ts`.

`packages/vscode/`: `package.json` (private placeholder; phase 2 fills it).

`openspec/changes/establish-theme-monorepo/`: `tasks.md` checkboxes, this report.

## Automated command results

All run on Node v24.18.0, pnpm 11.17.0:

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | PASS — lockfile up to date, supply-chain policies pass |
| `pnpm run build` | PASS — `tsc -p tsconfig.build.json` emits `packages/core/dist` |
| `pnpm run typecheck` | PASS — `tsc --noEmit` over `src` and `test` |
| `pnpm run lint` | PASS — `oxlint` no findings |
| `pnpm run format:check` | PASS — `oxfmt --check` all 33 files formatted |
| `pnpm run test` | PASS — 6 test files, 93/93 tests |
| `pnpm run validate` | PASS — typecheck + lint + format:check + test in sequence |
| `node -e` import of built `dist/index.js` + `assertValidTheme` | PASS |

## Complete palette review instructions

Review every canonical value in `packages/core/src/palette.ts` (50 entries) against the
approved references:

- Surfaces: chrome `#080909`, canvas `#0e1013`, active `#16191d`, elevated `#1e2227`,
  selected `#23272e`; boundaries subtle `#181b20`, strong `#30363f`, focus `#3e4452`.
- Ink: `#abb2bf`, bright `#d7dae0`, muted `#7f848e` (the only comment color).
- Syntax hues: red `#ef596f`, yellow `#e5c07b`, blue `#61afef`, cyan `#2bbac5`,
  orange `#d19a66`, green `#89ca78`, purple `#d55fde`, invalid `#f44747`.
- Signals/states: errorStrong `#c24038`, signal `#528bff`, tabMarker `#b4b4b4`,
  bracketMatch `#515a6b`.
- Version control: added `#109868`, modified `#948b60`, deleted `#9a353d`,
  ignored `#636b78`.
- ANSI: black `#3f4451`, red `#e05561`, green `#8cc265`, yellow `#d18f52`,
  blue `#4aa5f0`, magenta `#c162de`, cyan `#42b3c2`, bright black `#4f5666`,
  bright red `#ff616e`, bright green `#a5e075`, bright yellow `#f0a45d`,
  bright blue `#4dc4ff`, bright magenta `#de73ff`, bright cyan `#4cd1e0`,
  bright white `#e6e6e6` (ANSI white reuses ink bright `#d7dae0`).
- Alpha overlays: selection `#67769660`, selectionHighlight `#ffd33d44`,
  scrollbar `#4e566660`, scrollbarHover `#5a637580`, scrollbarActive `#747d9180`,
  findMatch `#d19a6644`, inkFaint `#abb2bf26`, terminalSelection `#abb2bf30`.

Then review the role composition in `packages/core/src/{surfaces,content,syntax,interaction,diagnostics,version-control,terminal,theme}.ts`
and confirm each role maps to the intended palette entry (test oracle:
`packages/core/test/palette.test.ts`).

## Package-boundary review instructions

1. Confirm `packages/core/package.json` is `"private": true` and declares no
   dependencies; confirm root `package.json` is private.
2. Confirm `packages/core/src/` contains no platform vocabulary — enforced by
   `test/boundary.test.ts` (product names, workbench color IDs, theme document keys,
   grammar scope selectors) — and no style directives (enforced at runtime by
   `test/cardinality.test.ts` and `validate.ts`).
3. Confirm nothing outside `packages/core` exists yet that could depend on core
   (`packages/vscode` is an empty private placeholder).

## Engineering-quality review

- **Duplication:** every hex literal lives exactly once in `palette.ts` (verified by
  search: the only other occurrences are a doc comment in `syntax.ts` and the
  deliberate `COMMENT_COLOR` pin in `validate.ts`). ANSI white reuses `inkBright`
  instead of duplicating `#d7dae0`. Intentionally accepted duplication: `validate.ts`
  and `test/palette.test.ts` independently pin approved values so that an accidental
  contract edit fails validation instead of silently propagating — validator and oracle
  must not import the data they guard.
- **Complexity:** plain data plus four small functions (`deepFreeze`, `isHexColor`,
  `collectLeaves`, `validateTheme`/`assertValidTheme`). No classes, factories,
  frameworks, or token pipelines.
- **Responsibilities:** one module per concern — palette data, one file per semantic
  domain, color format guard, immutability helper, leaf traversal, validation, theme
  composition, public surface in `index.ts`. Validation and tests contain no theme data
  mutations; immutable data contains no validation or I/O.
- **Dependency direction:** core has zero dependencies and imports nothing outside
  itself; no adapter exists yet, so no adapter can have been imported.

## Risks

- Diagnostic `warning` and VCS `renamed` intentionally share canonical hues with
  unrelated syntax roles via single palette entries (`orange`, `signal`); future
  adapters must map roles, not hues, so a hue adjustment does not leak across domains.
- `syntax.constructor` shadows `Object.prototype.constructor` as an own property;
  safe for our data usage, but consumers should access roles by literal key.
- Phase 2 must confirm the `#b4b4b4` active-tab border against Vivid Nights surfaces
  during the visual gate.

## Approval

_Awaiting explicit user approval. Approval text and date will be recorded here by the
implementer only after the user approves in conversation._
