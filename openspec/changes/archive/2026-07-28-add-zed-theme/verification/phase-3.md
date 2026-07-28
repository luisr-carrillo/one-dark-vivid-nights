# Phase 3 Verification: Hardening and Final Private Review

**Status:** Approved

**Scope:** Harden generated-artifact validation, complete root integration and documentation, perform a final implementation review, prove clean deterministic output, and stage the exact private Zed dev extension.

## Completed Work

- Hardened the Zed generated-file checker to reject missing, non-file, malformed JSON, stale, and unexpected output entries before comparing exact in-memory bytes.
- Added isolated temporary-directory coverage for every generated-artifact rejection path.
- Confirmed root generation, checking, typecheck, test, lint, format, validation, and offline Zed verification include the Zed package without changing VSIX packaging behavior.
- Updated root, architecture, and verification documentation for two sibling adapters, native-Windows Zed staging from WSL, visual review, rollback, provenance, and deferred publication.
- Removed the stale `INVALID_TOKEN` concept from both adapter matrices because the committed shared fixture has no invalid-syntax sample.
- Replaced the TypeScript fixture's unresolved package imports with `fixtures/support/types.ts`, which exports `UserAlias`, `Decorator`, and `ReadonlyRecord`; the fixture now typechecks with NodeNext resolution and legacy decorators.
- Mapped Zed Explorer added, modified, and deleted statuses to the approved VS Code visual relationship without changing the approved VS Code theme: vivid green `#89ca78`, yellow `#e5c07b`, and red `#ef596f`.
- Applied the committed semicolon formatter policy across the tracked source and test files.

## Automated Evidence

| Command | Result |
|---|---|
| `pnpm install --force --frozen-lockfile` | PASS — all four workspace projects resolved from the lockfile |
| `pnpm generate` twice with SHA-256 comparison | PASS — VS Code and Zed generated artifacts byte-identical across both runs |
| `pnpm verify:vsix` | PASS — exact temporary VSIX runtime allowlist verified |
| `pnpm verify:zed` | PASS — manifest, document, inventory, and determinism verified offline |
| `git diff c841e1b -- packages/vscode/themes/one-dark-vivid-nights-color-theme.json` | Expected one-line difference: user-approved bracket level 3 changed from red to orange; no Git-decoration keys changed |
| `pnpm validate` | PASS — build, typecheck, lint, format, root parity, 97 core, 39 VS Code, and 29 Zed tests, generated checks, and Zed verification |
| Direct TypeScript fixture check | PASS — `tsc --noEmit --module nodenext --moduleResolution nodenext --strict --experimentalDecorators fixtures/syntax/typescript.ts` |
| `git diff --check` | PASS — no whitespace errors |
| `openspec validate add-zed-theme --strict --json` | PASS |

## Final Engineering Assessment

- **DRY:** Core remains the only palette source. Both adapters resolve authored colors through core; only Zed's transparent RGBA sentinel is a necessary serialization literal.
- **KISS:** The Zed adapter remains a static theme-only extension with focused mapping, rendering, checking, and verification modules. The compact renderer only adds formatter-stable primitive-array output.
- **Single responsibility:** Generated-file validation owns output inventory and bytes; `verify-zed` owns extension/document/determinism checks; adapter-specific concept matrices own platform evidence.
- **Dependency direction:** Core has no adapter imports. VS Code and Zed are siblings that consume core only. The root parity test compares their evidence without becoming an adapter runtime dependency.
- **Platform behavior:** Official Zed built-in One style keys not represented in schema `0.2.0` remain explicitly documented and verified as official de facto behavior.
- **No publication:** No npm, VS Code Marketplace, Zed extension registry, or other registry command was run or added.

## Final Private Dev Extension

The generated Zed extension was staged and byte-checked at:

```text
C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed
```

The staged directory contains only the dev-extension manifest, attribution files, README, and the current generated theme. It is byte-identical to `packages/zed/themes/one-dark-vivid-nights.json`.

## Final Visual Checklist

1. In Zed, run `zed: install dev extension` and select the staged Windows directory above.
2. Select **One Dark Vivid Nights** from the theme selector.
3. Inspect workbench surfaces, active/inactive tabs, focus, selection, menus, command palette, widgets, diagnostics, version-control decoration, and terminal ANSI colors.
   Zed Explorer Git statuses should be vivid green for added, yellow for modified, and red for deleted, matching VS Code.
4. Open all thirteen files in `fixtures/syntax` and inspect the documented syntax markers with `dev: open highlights tree view`.
5. Confirm the accepted Zed differences:
   - Operators are neutral.
   - Markdown link text and task-list checkboxes are blue; link URIs and parentheses are purple.
   - CSS/SCSS properties are red because Zed shares the `property` capture across languages.
6. Enable `colorize_brackets` and confirm the five-level purple, green, orange, cyan, yellow cycle.
7. For TypeScript and TSX, inspect Tree-sitter results with `semantic_tokens` off, then optionally repeat with `combined`; use the documented readonly-variable rule if LSP const tokens need yellow constant styling.
8. Confirm rollback by selecting another theme and uninstalling the dev extension.

## Residual Risks

- External grammar availability and capture behavior can vary by Zed version.
- Zed cannot exactly reproduce all VS Code TextMate distinctions, including Markdown quote/code/link punctuation granularity and language-specific property coloring.
- LSP semantic tokens may override Tree-sitter captures after a file opens; the theme defines all default semantic style names, but readonly JS/TS variables still require the documented user rule for constant coloring.
- Theme schema `0.2.0` lacks syntax underline support.

## Approval

**Approved on 2026-07-28.** User approval: "phase 3 approved and committed."

The final staged Zed interface and fixtures were reviewed for private use. No npm package, VS Code Marketplace extension, Zed extension, or other registry artifact was published.
