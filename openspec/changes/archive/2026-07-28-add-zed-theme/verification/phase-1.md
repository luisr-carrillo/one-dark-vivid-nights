# Phase 1 Verification: Zed Package and Native Interface

**Status:** Approved

**Approval text:** "Phase 1 Approved and Commited."

**Approval date:** 2026-07-28

**Scope:** Create the private `packages/zed` workspace adapter, implement the native Zed UI/status/terminal mapping, wire it into root workspace validation, and verify it can be opened as a Zed dev extension.

## Changed Files

- `packages/zed/package.json` — private theme-only workspace package
- `packages/zed/tsconfig.json` — TypeScript configuration
- `packages/zed/extension.toml` — Zed extension manifest
- `packages/zed/LICENSE` — MIT license
- `packages/zed/NOTICE.md` — provenance notice
- `packages/zed/README.md` — local installation instructions
- `packages/zed/src/theme-contract.ts` — typed Zed theme-family schema v0.2.0
- `packages/zed/src/serialize-color.ts` — RGBA normalization from core
- `packages/zed/src/style.ts` — workbench, status, terminal, and syntax mappings
- `packages/zed/src/theme-family.ts` — deterministic document composer
- `packages/zed/src/render.ts` — deterministic JSON renderer
- `packages/zed/src/generated.ts` — validation + rendering entry point
- `packages/zed/src/generate.ts` — writes tracked artifact
- `packages/zed/src/check-generated.ts` — stale/unexpected-file checker
- `packages/zed/src/verify-zed.ts` — offline metadata/document/inventory/determinism verifier
- `packages/zed/src/theme-file.ts` — tracked artifact filename constant
- `packages/zed/test/serialize-color.test.ts` — serializer tests
- `packages/zed/test/document.test.ts` — document/metadata/style tests
- `packages/zed/test/hardening.test.ts` — generated-artifact rejection tests
- `packages/zed/themes/one-dark-vivid-nights.json` — tracked generated theme
- `package.json` — added `verify:zed` and included it in `validate`
- `pnpm-lock.yaml` — workspace dependency refresh
- `openspec/changes/add-zed-theme/tasks.md` — marked phase-1 implementation tasks complete

## Design Decisions Applied

- Sibling adapter: `packages/zed` depends only on `@one-dark-vivid-nights/core` at build/test time; no dependency on `packages/vscode`.
- Theme-only extension: `extension.toml` has no Rust, WASM, languages, commands, settings, variants, or runtime code.
- Native mapping: Zed semantic style keys map directly to core surfaces, boundaries, content, interaction, diagnostics, version-control, and terminal roles.
- RGBA boundary: opaque core colors get `ff`; existing alpha values are preserved.
- Omitted concepts: collaboration player colors are left unset so Zed supplies defaults; Zed-only muted states reuse ignored/comment family.

## Automated Commands and Results

| Command | Result |
|---|---|
| `pnpm install --lockfile-only` | PASS |
| `pnpm generate` | PASS — wrote both VS Code and Zed tracked artifacts |
| `pnpm typecheck` | PASS — core, vscode, zed |
| `pnpm test` | PASS — 97 core, 38 vscode, 17 zed tests |
| `pnpm check-generated` | PASS — both adapters current |
| `pnpm run lint` | PASS — oxlint clean |
| `pnpm run format:check` | PASS — oxfmt clean |
| `pnpm verify:zed` | PASS — metadata, document shape, inventory, determinism |
| `pnpm validate` | PASS — full recursive workspace validation including Zed |

## Engineering Quality Assessment

- **DRY:** All colors resolve through `@one-dark-vivid-nights/core`; no palette duplication in the adapter.
- **KISS:** Three focused mapping functions (`applyWorkbenchStyle`, `applyStatusAndTerminalStyle`, `applySyntaxStyle`) each own one responsibility.
- **Single responsibility:** Contracts, serialization, mappings, composition, rendering, generation, checking, and verification are separate modules.
- **Dependency direction:** `packages/zed` imports only core; core has no platform identifiers.
- No speculative abstraction around every Zed key; only sound native mappings are emitted.

## Manual Checklist

Completed in Zed 1.12.0 with the dev extension installed from a native Windows path.

Zed cannot install a dev extension directly from a WSL UNC path because it creates a Windows junction, and junctions cannot target `\\wsl.localhost\...`. The extension was staged at:

```text
C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed
```

Installation steps:

1. In Zed, run `zed: install dev extension`.
2. Select the staged Windows folder shown above.
3. Open the theme selector and choose **One Dark Vivid Nights**.

If the theme source changes later, rerun `pnpm generate` and recopy the `packages/zed` folder to the Windows staging path, then reload Zed.

Reviewed and accepted surfaces:

- [x] Primary surfaces (side bars, panels, editor) use the near-black Vivid Nights hierarchy.
- [x] Active and inactive tabs are distinguishable; active tab uses the active surface.
- [x] Focused elements show a visible focus boundary.
- [x] Selected items are distinct from hovered items.
- [x] Menus and command palette use elevated surfaces and readable text.
- [x] Status bar, title bar, and toolbar are consistent with the chrome surface.
- [x] Editor gutter, line numbers, and active line are readable.
- [x] Scrollbars are visible and respond to hover.
- [x] Diagnostic error/warning/info/hint colors are distinguishable.
- [x] Version-control added/modified/deleted/renamed decorations render.
- [x] Integrated terminal background and ANSI colors render correctly.
- [x] No runtime code, commands, or settings are exposed by the extension.

## Adjustments Accepted During Review

- `variable.parameter` is mapped to `variable` (red), matching the approved TypeScript/TSX visual review.
- `editor.invisible` was mapped to `inkFaint` (`#abb2bf26`) so whitespace/indent dots are subtle like VS Code whitespace rendering.
- `enum` was mapped to `type` (yellow) for names like `UserKind`, `variant` to `enumMember` (cyan) for `Member`, and `constructor` to `keyword` (purple) for class constructor keywords.
- `variable.special` was mapped to `type` (yellow) so language variables like `this` match VS Code's `variable.language`.
- Operators were mapped to neutral foreground (`#abb2bf`) as the sole intentional Zed syntax divergence. Punctuation now uses the closest VS Code relationship available to each shared Zed capture, while `attribute` remains orange (`constant`) for HTML attributes and decorators.

## Risks

- Zed dev extensions require a manual UI step; this phase cannot be fully automated.
- Windows Zed loading a WSL path may show path-encoding quirks in the extension picker.
- Some Zed style keys have no direct core equivalent and reuse the closest semantic role.
- Fixture migration and syntax coverage are intentionally deferred to phase 2.

## Approval

Phase 1 approved by the user in conversation. This approval does not publish anything.
