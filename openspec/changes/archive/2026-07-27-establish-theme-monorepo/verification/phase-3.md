# Phase 3 Verification — Independently Authored Syntax Behavior

**Status:** Approved

## Scope

- Thirteen representative fixtures: TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown,
  JavaScript, SCSS, TOML, Vue, XML, and YAML under `fixtures/vscode/`.
- One canonical 58-entry concept matrix in `packages/vscode/src/concepts.ts`.
- 296 ordered TextMate rules covering 478 concrete scopes: the reviewed 272-rule Night
  Flat / legacy Vivid behavior matrix plus 24 primary-language refinements.
- 10 narrow reviewed semantic-token overrides with semantic highlighting enabled.
- Plain styling only: all comments resolve to `#7f848e`; no bold or italic rules; the
  sole underline rule is limited to semantic `markup.underline` content.
- Diagnostic squiggles use only `editorError`, `editorWarning`, `editorInfo`, and
  `editorHint` foregrounds; their border keys are deliberately absent to prevent a
  second flat underline.
- Deterministic generated theme updated with populated `tokenColors`,
  `semanticTokenColors`, and `semanticHighlighting: true`.
- Review VSIX rebuilt and installed locally as `luisr-carrillo.one-dark-vivid-nights`.

## Changed Files

`fixtures/vscode/`: `typescript.ts`, `component.tsx`, `settings.json`,
`settings.jsonc`, `index.html`, `styles.css`, `README.md`, `javascript.js`,
`styles.scss`, `config.toml`, `component.vue`, `document.xml`, `config.yaml`.

`packages/vscode/src/`: `concepts.ts`, `textmate.ts`, `textmate-night-flat.ts`,
`textmate-primary.ts`, `semantic.ts`; updated `theme-document.ts` and `render.ts`.

`packages/vscode/test/`: `syntax.test.ts`; generated
`themes/one-dark-vivid-nights-color-theme.json`; phase task checkboxes and this report.

## Automated Results

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | PASS |
| `pnpm run typecheck` | PASS — both packages |
| `pnpm run lint` | PASS — oxlint, no findings |
| `pnpm run format:check` | PASS — oxfmt, 65 files |
| `pnpm run test` | PASS — core 97/97, VS Code 34/34 |
| `pnpm run validate` | PASS — build, typecheck, lint, format, test |
| `pnpm run generate` twice | PASS — identical SHA-256 `e186acfa7d4978a1418a32e018fa26cb7ca01b2c391db7ca00325efac3452ba6` |
| `pnpm run package:vscode` | PASS — 7-file, 12.07 KB VSIX |
| `code --install-extension … --force` | PASS — installed locally |
| `openspec validate establish-theme-monorepo` | PASS |

## Concept Matrix

The matrix below is a rendered evidence view of the canonical source in
`packages/vscode/src/concepts.ts`. Tests require every marker to exist in its fixture
and every expected role to exist in core.

| Fixture | Exercised marker -> expected core role |
| --- | --- |
| `typescript.ts` | `LINE_COMMENT`, `BLOCK_COMMENT` -> comment; `'member'` -> string; `42` -> number; `READONLY_CONSTANT` -> type-yellow; `mutableVariable` -> variable-red; `constructorParameter` -> foreground; `propertyName` -> property-red; `declaredFunction`, `methodName` -> function-blue; `UserService`, `UserShape`, `UserAlias`, `TValue`, `UserKind` -> type-yellow; `Member` -> enumMember-cyan; `sealed`, `import` -> function-blue; `export` -> keyword-purple; `OPERATOR_TOKEN` -> operator-cyan; `INTERPOLATION_TOKEN` -> keyword-purple punctuation; `INVALID_TOKEN` -> invalid |
| `component.tsx` | `GreetingCard` -> function-blue; `GreetingProps` -> type-yellow; `onActivate` -> property-red; `data-testid` -> constant-orange; `jsxMessage` -> variable-red |
| `settings.json` | `editor.tabSize` -> property; `true` -> constant |
| `settings.jsonc` | `JSONC_COMMENT` -> comment |
| `index.html` | `main` -> variable-red; `aria-label`, `&amp;` -> constant-orange |
| `styles.css` | `.card` -> constant-orange; `--accent` -> operator-cyan; `@media` -> keyword-purple |
| `README.md` | `Fixture Heading` -> variable-red; `Fixture Link` -> keyword-purple; `inline code` -> string-green; `MARKUP_PUNCTUATION` -> foreground |
| `javascript.js` | `JAVASCRIPT_COMMENT` -> comment; `formatUser` -> function-blue; `userName` -> variable-red; `JAVASCRIPT_NUMBER` -> constant-orange |
| `styles.scss` | `.card` -> constant-orange; `$accent` -> variable-red; `@media` -> keyword-purple |
| `config.toml` | `TOML_COMMENT` -> comment; `title` -> property-red; `enabled`, `retries` -> constant-orange |
| `component.vue` | `VUE_MESSAGE` -> variable-red; `aria-label` -> constant-orange; embedded TypeScript uses the compatibility matrix |
| `document.xml` | `XML_COMMENT` -> comment; `catalog` -> variable-red; `aria-label`, `&amp;` -> constant-orange |
| `config.yaml` | `YAML_COMMENT` -> comment; `name` -> property-red; `enabled`, `retries` -> constant-orange |

## TextMate And Semantic Evidence

- `textmate-night-flat.ts` contains 272 ordered rules and 438 unique scopes. Selector
  order is retained because TextMate precedence is observable behavior; foregrounds are
  symbolic core references rather than copied color literals.
- A stable SHA-256 fingerprint
  `ef97acf4d2bd6bd0d64d71574d5928107d7261e8b2497f1a7ae4ded4826b63ef`
  protects exact source rule ordering and role assignment.
- Direct normalized comparison against the reviewed old generated artifact reports zero
  foreground/style mismatches and equal semantic-selector values. The only structural
  difference is serialization of one scope with an irrelevant leading space
  (`meta.brace.square`); VS Code matching behavior is unchanged.
- Representative parity assertions cover TypeScript variables/constants/parameters,
  functions/types/imports/interpolation, HTML/TSX tags and attributes, JSON properties,
  CSS properties, and Markdown headings/links/code.
- The old `#777e89` secondary comment color is deliberately normalized to `#7f848e` for
  every comment scope. Pure white and embedded-boundary colors needed by five invalid/Xi
  and one PHP scope are named in core; no raw colors exist in adapter source.
- Semantic highlighting uses the reviewed narrow 10-selector matrix rather than broad
  TypeScript token overrides, preventing semantic activation from recoloring the entire
  editor differently from TextMate.
- `textmate-primary.ts` appends 24 focused rules for the requested JavaScript, SCSS,
  TOML, Vue, XML, and YAML coverage. All use existing core roles; Go and Lua remain
  compatibility-only with no dedicated fixture commitments.
- The renderer serializes authored scope arrays as comma-separated TextMate scope strings
  in JSON. This preserves authored order while keeping generated JSON byte-stable under
  Oxfmt.

## Visual Relationship Recalibration

Manual review found the initial compact reconstruction visibly diverged from both the
old Vivid Nights artifact and OneDark-Pro Night Flat. Targeted corrections still left
broad mismatches because only 22 of 438 reviewed scopes overlapped. By explicit user
direction, the implementation moved to a tracked symbolic compatibility matrix:

- Removed the over-broad `identifier` selector, which colored unrelated text red.
- Restored old Vivid relationships for readonly constants (yellow), parameters (plain
  foreground), import expressions (blue), template expression body (foreground), and
  interpolation punctuation (purple).
- Restored TSX/HTML tags (red), attributes (orange), CSS selectors (orange), CSS property
  names (cyan), Markdown headings (red), Markdown links (purple), and inline code
  (green).
- Added exact matrix count/scope/fingerprint tests plus representative cross-language
  parity assertions. Comments remain the project-required `#7f848e`, intentionally
  replacing the legacy second comment shade.

## Token And Scope Inspection

The review VSIX is already installed. After **Developer: Reload Window**:

1. Open `fixtures/vscode/typescript.ts` and run **Developer: Inspect Editor Tokens and
   Scopes** from the Command Palette. Inspect `READONLY_CONSTANT`, `mutableVariable`,
   `propertyName`, `declaredFunction`, `UserService`, `Member`, `sealed`, and the
   template interpolation. Record the listed TextMate scopes and whether the expected
   colors appear.
2. In workspace settings, temporarily set `"editor.semanticHighlighting.enabled": false`.
   Reload the file and inspect the same TypeScript tokens. Expected fallback
   relationships: readonly yellow, parameters plain foreground, variables/properties
   red, functions/import expressions/decorators blue, types yellow, enum members cyan,
   template punctuation purple, comments `#7f848e`.
3. Remove that override or set it to `true`, wait for TypeScript language features to
   initialize, and inspect again. Expected semantic relationships are identical to the
   fallback relationships listed above; no representative token should shift to an
   unrelated hue.
4. Inspect `component.tsx`: `GreetingCard` blue, `GreetingProps` yellow, `onActivate`
   red, `data-testid` orange, JSX expression variable red. Inspect `settings.jsonc`
   comment, `index.html` red/orange tag-attribute-entity, `styles.css` orange/cyan/purple
   selector-property-at-rule, and `README.md` red/purple/green heading-link-code.
5. Capture screenshots or paste scope-inspector output for the before/after TypeScript
   checks into the approval response. No scope inspection is automated because VS Code
   exposes it through the interactive editor UI.
6. In `typescript.ts`, inspect the deliberate invalid `@` token and introduce a temporary
   type mismatch if needed. Errors and warnings must render as one wavy squiggle only;
   no second flat underline should appear.
7. Inspect `javascript.js`, `styles.scss`, `config.toml`, `component.vue`, `document.xml`,
   and `config.yaml`. Confirm the matrix colors listed above. In Vue, inspect both
   template tag/attribute scopes and the embedded TypeScript expression. In XML and Vue,
   paste the scope inspector output into the approval response if an installed extension
   uses a different scope name so the focused selector can be updated.

## Engineering Quality Review

- **Duplicated selectors:** the compatibility matrix is the single selector source;
  fixture concepts and tests reference outcomes without duplicating selector arrays.
- **Over-generalized rules:** preserving the reviewed 272-rule order is intentional
  compatibility behavior, accepted after the compact generic approach failed visual
  review. A fingerprint prevents accidental broad-rule drift.
- **Mixed responsibilities:** fixtures, concept matrix, compatibility selectors,
  semantic overrides, document composition, and deterministic rendering remain separate.
  The renderer performs only serialization adaptation.
- **Dependency direction:** syntax modules consume core roles only. Core has no scopes or
  selectors, and generated JSON is never source input.
- **Intentional duplication:** this report renders the concept matrix as evidence while
  `concepts.ts` remains the canonical machine-checked source. The report does not drive
  generation or tests.

## Risks

- TextMate scope names can vary with VS Code grammar updates; the compatibility matrix is
  pinned to the reviewed behavior and should change only with fresh fixture evidence.
- Vue and XML use standard extension grammar scope names; manual scope inspection of
  these two fixtures is required before Phase 3 approval. Go and Lua are explicitly
  deferred rather than claimed as fully supported.
- Semantic classification can vary with TypeScript language-service context. The
  before/after check is required before approval.
- The `INVALID_TOKEN` fixture is deliberately malformed and may receive grammar-specific
  invalid scope behavior; inspect it manually rather than assuming every parser agrees.
- Markdown links are purple without decorative underline styling. The sole underline
  rule remains limited to semantic `markup.underline` content.
- Screenshots remain user-collected review evidence because token/scope inspection is an
  interactive VS Code capability.

## Post-Review Diagnostic Correction

Manual review found that explicit `editorError.border`, `editorWarning.border`,
`editorInfo.border`, and `editorHint.border` mappings rendered a second flat line beneath
the normal diagnostic squiggle. OneDark-Pro Night Flat maps diagnostic foregrounds only.
The four border keys were removed; a regression test now requires diagnostic foregrounds
and forbids the secondary border keys. The corrected review VSIX was rebuilt and
reinstalled locally.

## Approval

**Approval text:** "all that i have seen looks well and liked it. Approved and
committed. Continue to phase 4."

**Accepted limitations:** Go and Lua remain deferred without dedicated fixture support.

**Approval date:** 2026-07-27
