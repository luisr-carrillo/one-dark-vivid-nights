# Phase 2 Verification: Zed Syntax and Shared Fixtures

**Status:** Awaiting human approval

**Scope:** Migrate the thirteen syntax fixtures to a platform-neutral location, add a Zed-specific fixture concept matrix, verify every marker resolves through core, and inspect representative captures in Zed.

## Changed Files

- `fixtures/vscode/` → `fixtures/syntax/` — moved all thirteen fixture files; retained the later Markdown and CSS review additions
- `packages/vscode/test/syntax.test.ts` — updated fixture directory reference from `vscode` to `syntax`
- `packages/zed/src/style.ts` — restored red parameters and properties, yellow uppercase constants, purple links/interpolation, neutral operators, and semantic-token style names so LSP overlays resolve to the same palette
- `packages/zed/src/style.ts` and `packages/vscode/src/workbench.ts` — added a shared five-level purple, green, red, cyan, yellow bracket-colorization cycle; VS Code level six repeats purple and Zed cycles its five native `accents`
- `packages/zed/src/concepts.ts` — new Zed-specific fixture concept matrix with query-backed target spans, captures, and theme fallbacks
- `packages/zed/test/syntax.test.ts` — new tests requiring every fixture, marker, target, role, capture mapping, and emitted role color
- `test/syntax-parity.test.ts` — root-level cross-adapter parity guard with an evidence-backed divergence allowlist
- `tsconfig.test.json` and `package.json` — typecheck and run the parity guard without coupling either adapter to its sibling
- `docs/verification.md` — updated fixture path reference
- `docs/architecture.md` — updated fixture path reference
- `openspec/changes/add-zed-theme/tasks.md` — marked phase-2 implementation tasks complete

## Design Decisions Applied

- Fixture source is now shared at `fixtures/syntax`; each adapter keeps its own platform-specific concept matrix.
- VS Code matrix remains authoritative for VS Code TextMate/semantic verification.
- Zed matrix documents the native Tree-sitter capture used for each concept and resolves every color through core.
- Cross-adapter parity is checked at the repository root so neither adapter imports the other.
- Languages not shipped with base Zed are identified for manual grammar-extension review rather than skipped silently.

## Automated Commands and Results

| Command | Result |
|---|---|
| `pnpm generate` | PASS — regenerated both adapters, VS Code output byte-identical |
| `pnpm typecheck` | PASS — core, vscode, zed |
| `pnpm test` | PASS — 1 root parity, 97 core, 38 vscode, 25 zed tests |
| `pnpm run typecheck:parity` | PASS — typed parity allowlist and sibling-adapter comparison |
| `pnpm run test:parity` | PASS — 55 exact marker colors, 4 platform constraints, and 2 approved divergences |
| Bracket-cycle adapter tests | PASS — Zed five accents and VS Code levels 1–6 match the approved cycle |
| `pnpm check-generated` | PASS — both adapters current |
| `pnpm run lint` | PASS — oxlint clean |
| `pnpm run format:check` | PASS — oxfmt clean |
| `pnpm verify:zed` | PASS — metadata, document shape, inventory, determinism |
| `pnpm validate` | PASS — full recursive workspace validation including Zed |

## Zed Fixture Concept Matrix

| Language | Fixture | Markers | Expected Zed captures |
|---|---|---|---|
| TypeScript | `typescript.ts` | comments, string, number, constant, variable, parameter, property, function, method, type, enum, enum member, decorator, keyword, operator, interpolation, invalid label | `comment`, `string`, `number`, `constant`, `variable`, `variable.parameter`, `property`, `function`, `type`, `keyword`, `operator`, `punctuation.special`; the invalid label remains a comment |
| TSX | `component.tsx` | function, type, property, attribute, variable | `function`, `type`, `property`, `attribute`, `variable` |
| JSON | `settings.json` | property, boolean | `property.json_key` → `property`, `boolean` |
| JSONC | `settings.jsonc` | comment | `comment` |
| HTML | `index.html` | tag, attribute, entity | `tag`, `attribute`, `constant` |
| CSS | `styles.css` | selector, custom property, standard property, at-rule | `selector.class` → `selector`, `variable`, `property`, `keyword` |
| Markdown | `README.md` | heading, link, inline code, list marker, quote marker, plain text | `title.markup`, `link_text.markup`, `link_uri.markup`, `text.literal.markup`, `punctuation.list_marker.markup`, `punctuation.markup`, `text` |
| JavaScript | `javascript.js` | comment, uppercase constants, function, variable | `comment`, `constant`, `function`, `variable` |
| SCSS | `styles.scss` | selector, variable, standard property, at-rule | `selector`, `variable`, `property`, `preproc` |
| TOML | `config.toml` | comment, property, boolean | `comment`, `property`, `boolean` |
| Vue | `component.vue` | variable, attribute | `variable`, `attribute` |
| XML | `document.xml` | comment, tag, attribute | `comment`, `tag`, `attribute` |
| YAML | `config.yaml` | comment, property, boolean | `comment`, `property`, `boolean` |

## Base vs. External Grammars

Expected base Zed grammars (no extra install required):

- TypeScript, TSX, JSON, JSONC, CSS, Markdown, JavaScript, YAML

Expected external grammar extensions needed for visual inspection:

- **SCSS** — install a Zed SCSS grammar extension if available
- **HTML** — install Zed's HTML extension
- **TOML** — install a Zed TOML grammar extension if available
- **Vue** — install a Zed Vue grammar extension if available
- **XML** — install a Zed XML grammar extension if available

If a grammar is unavailable, record that the automated fixture-concept tests still pass (marker exists and capture maps to a core role), but native visual inspection could not be completed for that language.

## Engineering Quality Assessment

- **DRY:** Fixture source is shared; adapter matrices are platform-specific evidence, not duplicated source or palette.
- **KISS:** Each concept maps one marker → one core role → one Zed capture.
- **Single responsibility:** `packages/zed/src/concepts.ts` owns Zed evidence; `packages/vscode/src/concepts.ts` owns VS Code evidence.
- **Dependency direction:** Zed tests read fixtures but do not depend on VS Code implementation.
- **Parity ownership:** The root guard compares sibling outputs and rejects missing, undocumented, and stale exceptions; the adapters remain independent.

## Automated Parity Result

All 61 shared fixture markers are present in both adapter matrices. The static fallback guard records 55 exact effective color matches, four unavoidable platform constraints, and two explicitly approved divergences; native runtime rendering remains part of the human checklist. Tests enforce that every intentional difference is explicitly enumerated.

| Marker | Zed result | Classification |
|---|---|---|
| `Member` | red `property` with Tree-sitter-only highlighting | Zed TypeScript platform constraint; semantic tokens may refine it to cyan `variant` |
| `import` | purple `keyword.import` fallback | Zed TypeScript platform constraint |
| `OPERATOR_TOKEN` target `testVar > 0` | neutral `operator` | user-approved divergence |
| Markdown link text and task-list `[x]` | blue `link_text.markup`; URI and parentheses remain purple `link_uri.markup` | user-approved Zed Markdown divergence |
| CSS `--accent` | red `variable` | Zed CSS platform constraint |
| CSS `position` (and SCSS equivalents) | red `property` | user-accepted Zed constraint: one shared property capture cannot be red in TypeScript/JSON and neutral in CSS simultaneously |

Any new mismatch, resolved mismatch with a stale exception, missing rationale, missing evidence, or missing owner fails `pnpm run test:parity`.

## Native Syntax Inspection Instructions

1. Reinstall the dev extension from the staged Windows path:
   ```text
   C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed
   ```
2. Open each fixture in Zed.
3. Use `editor: copy active file path` or the status bar to confirm the file name.
4. Visually confirm that the representative markers resolve to the intended core role colors:
   - Comments → muted gray `#7f848e`
   - Strings → green `#89ca78`
    - Numbers and built-in constants → orange `#d19a66`
    - Uppercase JavaScript/TypeScript constants and types → yellow `#e5c07b`
    - Variables/parameters → red `#ef596f`
    - Properties in all languages (TypeScript, JSON, TOML, YAML, CSS/SCSS) → red `#ef596f` (CSS/SCSS red accepted as the shared-capture trade-off)
   - Functions/methods → blue `#61afef`
   - Types/enums → yellow `#e5c07b`
     - Enum members → cyan `#2bbac5` when semantic tokens emit `variant`; otherwise TypeScript Tree-sitter uses red `property`
   - Keywords → purple `#d55fde`
   - Operators → neutral foreground `#abb2bf` (the only approved divergence)
   - Interpolation/special punctuation → purple `#d55fde` where Zed emits `punctuation.special`
   - The current invalid fixture label is inside a gray comment and is not invalid-syntax evidence
5. Inspect Tree-sitter behavior with `semantic_tokens` left at its default `off` value.
6. For TypeScript and TSX, repeat representative checks with `semantic_tokens: "combined"` and record any LSP semantic-token override that changes the approved relationship.

## Official Zed Documentation Audit

- The generated family follows theme schema `0.2.0` and the theme-only extension manifest contains all required fields.
- The theme now covers every capture in Zed's documented syntax vocabulary, plus only captures demonstrated by Zed's official built-in One theme.
- Added missing documented captures: `constant.builtin`, `type.builtin`, and `tag.doctype`.
- Removed the ineffective `quote` capture because it is absent from both the documented vocabulary and built-in One theme.
- Added native Zed keys for active search matches, hovered line numbers, bracket highlights, panel indent guides, terminal ANSI background, and explicit version-control states.
- Collaboration `players`, word-level VCS backgrounds, and conflict-marker backgrounds remain intentionally omitted because core has no approved collaboration identities or state-specific alpha roles.
- The current published schema lags several keys used by Zed's own built-in One theme (`editor.hover_line_number`, `search.active_match_background`, and `version_control.*`); these keys are retained as official de facto behavior.
- Current official CSS, Markdown, Markdown-inline, JSON, YAML, and TypeScript query files were checked directly. Exact source-backed theme keys now cover JSON properties and the Markdown title, link, URI, inline-code, list-marker, quote-marker, and plain-text captures.
- The theme now defines every style name referenced by Zed's default semantic-token rules (`type.class`, `type.enum.member`, `function.method`, `variable.builtin`, `keyword.operator`, etc.), so LSP semantic-token overlays resolve to the same palette as Tree-sitter captures instead of falling back to unrelated colors.
- One case remains outside theme control: JS/TS language servers report `const` declarations as `variable` tokens with the `readonly` modifier, which Zed's default rules do not distinguish from plain variables. The README ships a user `semantic_token_rules` snippet that maps `variable` + `readonly` to the `constant` style; alternatively `semantic_tokens: "off"` gives exact Tree-sitter colors.
- Direct visual regressions were corrected: `variable.parameter` is red, uppercase JavaScript constants are yellow, and properties are red in every language (the user accepts red CSS/SCSS properties in exchange for TypeScript/JSON parity). Interpolation punctuation and Markdown link URIs remain purple; Markdown link text and task-list checkboxes are blue. Neutral `operator` and blue Markdown link text are the two intentional Zed divergences.
- Both adapters now define the same five-level bracket sequence: purple `#d55fde`, green `#89ca78`, red `#ef596f`, cyan `#2bbac5`, and yellow `#e5c07b`. VS Code repeats purple in its mandatory sixth slot; Zed repeats after its five-item `accents` array. Enabling the feature remains a user setting (`editor.bracketPairColorization.enabled` in VS Code and `colorize_brackets` in Zed).
- A Zed-local emitted-role assertion and typed root-level cross-adapter parity guard now prevent declaration-only evidence from masking color drift.

## Accepted Platform Limitations

- Zed theme schema `0.2.0` has no underline property, so semantic markup underline cannot be represented.
- Zed's documented syntax vocabulary has no block-quote capture, so the entire Markdown quote range cannot be colored independently by a theme; only emitted punctuation/text captures can be styled.
- Zed’s generic `property` capture is shared by TypeScript/TSX, CSS/SCSS, TOML, and YAML. The user accepts red CSS/SCSS properties so that TypeScript, JSON, TOML, and YAML properties match VS Code; VS Code's neutral standard-CSS properties cannot be reproduced separately.
- Zed’s Markdown grammar cannot exactly match VS Code’s scope granularity: block-quote text is plain `text` rather than quote text, inline-code delimiters share `text.literal.markup` with code content, and link delimiters/URIs share `link_uri.markup`. These are platform constraints, not approved visual divergences.
- LSP semantic tokens can reclassify Tree-sitter results after a file opens (e.g., `const` names reported as `variable` + `readonly` instead of `constant`). All style names referenced by Zed's default rules are defined, and the remaining readonly-variable gap requires the documented user settings rule.
- The fixture text `INVALID_TOKEN @` is wholly inside a TypeScript comment, so it does not provide native invalid-token capture evidence in Zed.
- Languages requiring external grammars cannot be inspected until the corresponding Zed extension is installed.

## Risks

- External grammar availability and capture behavior can differ between Zed versions.
- Some fixtures may need minor marker adjustments if external grammars do not emit the expected captures.
- The `attribute` capture is shared between HTML attributes and TypeScript decorators, so both are orange.
- Post-phase-1 native UI keys added by the official documentation audit must be included in the phase-2 visual recheck before approval.

## Approval

Awaiting explicit phase-2 approval. The user approved neutral operators plus blue Markdown links/task-list checkboxes as intentional Zed differences, and explicitly accepts red CSS/SCSS properties as the shared-`property`-capture trade-off. Remaining unavoidable constraints are documented but are not approved design divergences. The corrected extension was staged and byte-checked at `C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed`. Approval text and date will be recorded here only after the user completes fixture and affected-UI inspection in conversation. This approval will not publish anything.
