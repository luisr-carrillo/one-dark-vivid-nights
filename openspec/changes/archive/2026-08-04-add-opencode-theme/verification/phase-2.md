# Phase 2 Verification: OpenCode Markdown, Syntax, and Diffs

**Status:** Approved

**Scope:** Tasks 2.1 through 2.6 complete the fixed 50-key OpenCode `1.18.9` TUI document: the retained 15 shell keys, 14 Markdown keys, 9 global syntax keys, and 12 diff keys. This report records automated and project-local staging evidence only; no interactive visual self-approval was performed.

## Completed Work

- Added the approved Markdown mappings: red headings, blue link labels, purple destinations, green code, gray block quotes, yellow emphasis/list items, orange strong text, and cyan list enumeration.
- Added all nine OpenCode global syntax roles from Vivid Nights core relationships. OpenCode has no per-language capture or semantic-token vocabulary, so the mapping deliberately remains global.
- Added all 12 diff mappings: version-control text for ordinary changes, vivid syntax colors for highlights, muted context and line numbers, and existing near-black surfaces/boundaries for backgrounds.
- Expanded offline validation to require the exact complete vocabulary by default and reject unresolved and circular definition references.
- Expanded tests for full inventory, mapping relationships, link separation, one comment color, definition usage, diff background distinctions, core provenance, and negative reference cases.
- Regenerated the canonical artifact and staged it byte-identically in the existing phase-1 review project without modifying user configuration.

## Complete Key-to-Core Matrix

| OpenCode key | Definition | Core relationship |
| --- | --- | --- |
| `primary` | `primary` | `interaction.accent` |
| `secondary` | `secondary` | `syntax.keyword` |
| `accent` | `accent` | `syntax.operator` |
| `error` | `error` | `diagnostics.error` |
| `warning` | `warning` | `diagnostics.warning` |
| `success` | `success` | `syntax.string` |
| `info` | `info` | `diagnostics.info` |
| `text` | `text` | `content.foreground` |
| `textMuted` | `textMuted` | `content.foregroundMuted` |
| `background` | `background` | `surfaces.canvas` |
| `backgroundPanel` | `backgroundPanel` | `surfaces.chrome` |
| `backgroundElement` | `backgroundElement` | `surfaces.active` |
| `border` | `border` | `boundaries.strong` |
| `borderActive` | `borderActive` | `boundaries.focus` |
| `borderSubtle` | `borderSubtle` | `boundaries.subtle` |
| `diffAdded` | `added` | `versionControl.added` |
| `diffRemoved` | `deleted` | `versionControl.deleted` |
| `diffContext` | `textMuted` | `content.foregroundMuted` |
| `diffHunkHeader` | `accent` | `syntax.operator` |
| `diffHighlightAdded` | `success` | `syntax.string` |
| `diffHighlightRemoved` | `variable` | `syntax.variable` |
| `diffAddedBg` | `backgroundElement` | `surfaces.active` |
| `diffRemovedBg` | `backgroundPanel` | `surfaces.chrome` |
| `diffContextBg` | `background` | `surfaces.canvas` |
| `diffLineNumber` | `textMuted` | `content.foregroundMuted` |
| `diffAddedLineNumberBg` | `borderSubtle` | `boundaries.subtle` |
| `diffRemovedLineNumberBg` | `border` | `boundaries.strong` |
| `markdownText` | `text` | `content.foreground` |
| `markdownHeading` | `variable` | `syntax.variable` |
| `markdownLink` | `secondary` | `syntax.keyword` |
| `markdownLinkText` | `primary` | `syntax.function` (same blue core leaf as `interaction.accent`) |
| `markdownCode` | `success` | `syntax.string` |
| `markdownBlockQuote` | `comment` | `syntax.comment` (`#7f848e`) |
| `markdownEmph` | `type` | `syntax.type` |
| `markdownStrong` | `constant` | `syntax.constant` |
| `markdownHorizontalRule` | `borderSubtle` | `boundaries.subtle` |
| `markdownListItem` | `type` | `syntax.type` |
| `markdownListEnumeration` | `accent` | `syntax.operator` |
| `markdownImage` | `secondary` | `syntax.keyword` |
| `markdownImageText` | `primary` | `syntax.function` (same blue core leaf as `interaction.accent`) |
| `markdownCodeBlock` | `text` | `content.foreground` |
| `syntaxComment` | `comment` | `syntax.comment` (`#7f848e`) |
| `syntaxKeyword` | `secondary` | `syntax.keyword` |
| `syntaxFunction` | `primary` | `syntax.function` (same blue core leaf as `interaction.accent`) |
| `syntaxVariable` | `variable` | `syntax.variable` |
| `syntaxString` | `success` | `syntax.string` |
| `syntaxNumber` | `warning` | `syntax.number` (same orange core leaf as `diagnostics.warning`) |
| `syntaxType` | `type` | `syntax.type` |
| `syntaxOperator` | `accent` | `syntax.operator` |
| `syntaxPunctuation` | `text` | `syntax.foreground` (same foreground core leaf as `content.foreground`) |

## Automated and Staging Evidence

| Command | Result |
| --- | --- |
| `pnpm --filter one-dark-vivid-nights-opencode typecheck` | PASS |
| `pnpm --filter one-dark-vivid-nights-opencode test` | PASS — 3 files, 13 tests |
| `pnpm --filter one-dark-vivid-nights-opencode generate` | PASS — canonical 50-key artifact regenerated |
| `pnpm --filter one-dark-vivid-nights-opencode check-generated` | PASS |
| `pnpm --filter one-dark-vivid-nights-opencode verify:opencode` | PASS |
| `sha256sum packages/opencode/themes/one-dark-vivid-nights.json /tmp/opencode/one-dark-vivid-nights-phase-1/.opencode/themes/one-dark-vivid-nights.json` | PASS — both `66af722bd006e00bbdd08bae03ae5116187be2cae1d5bcd31bf1249f923fc4dd` |
| `node --input-type=module --eval "…tui.json…"` | PASS — staged `tui.json` selects `one-dark-vivid-nights` |
| `pnpm validate` | PASS — workspace build, type checks, lint, format, tests, generated-artifact checks, and Zed verification |
| `openspec validate add-opencode-theme --strict --json` | PASS — 1 change valid, 0 issues |
| `git diff --check` | PASS |

## Engineering Quality Assessment

- **Core provenance:** `packages/opencode` continues to import only `@one-dark-vivid-nights/core`; generated raw definitions resolve exclusively to core leaves, while every theme value is a definition reference.
- **Contract:** The strict offline contract has the exact 50-key stable inventory and excludes dark/light variants, ANSI indexes, unknown keys, and runtime-only extensions. It also rejects unresolved and circular definition references.
- **Determinism:** Repeated generation preserved the canonical artifact hash recorded above; the staged artifact is byte-identical to it.
- **Scope:** No plugin, runtime integration, publication, sibling-adapter import, palette addition, light variant, or root-workflow integration was added. Phase 3 remains untouched.

## Native Phase-2 Review Checklist

From `/tmp/opencode/one-dark-vivid-nights-phase-1`, run `opencode` in a truecolor terminal and confirm the selected theme is `one-dark-vivid-nights`. Inspect:

1. Markdown headings, link label versus destination, inline/code-block text, block quotes, emphasis, strong text, horizontal rules, lists, and images.
2. Global highlighted-code comments, keywords, functions, variables, strings, numbers, types, operators, and punctuation.
3. Diff additions, removals, context, hunk headers, highlighted spans, line numbers, and each diff background.
4. Tool output and ordinary conversation text alongside the retained shell, panel, focus, and status states.

## Limitations and Risks

- No interactive OpenCode session was launched or self-approved. Native rendering, terminal/font contrast, and diff readability remain for the user-only 2.7 gate.
- OpenCode provides one global syntax vocabulary, not per-language or semantic-token distinctions.
- Diff backgrounds intentionally reuse opaque near-black core surfaces/boundaries; no tinted adapter-only colors were added.
- The OpenCode public schema remains mutable and can diverge from runtime behavior. This adapter targets `1.18.9` and relies on its pinned offline contract.
- The project-local stage is disposable and leaves global user configuration unchanged. Rollback is to exit OpenCode and remove `/tmp/opencode/one-dark-vivid-nights-phase-1`.

## Approval

**Approved on 2026-07-28.** User approval: "phase approved, continue with next phase."

Accepted behavior: normal syntax uses the shared Vivid Nights `#ef596f` variable red; ordinary removed diff text remains the intentionally muted core version-control deleted red `#9a353d`, while highlighted removed spans use `#ef596f`. This approval did not publish or globally install anything.
