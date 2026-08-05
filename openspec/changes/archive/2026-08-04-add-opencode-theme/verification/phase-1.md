# Phase 1 Verification: OpenCode Package and TUI Shell

**Status:** Approved

**Scope:** Create the private OpenCode TUI generator package, strict stable vocabulary contract, phase-one TUI shell mappings, deterministic generated artifact, package checks, and project-local review staging.

## Completed Work

- Added private `packages/opencode` with only the workspace core dependency and scripts for generation, freshness checking, offline verification, typechecking, and tests.
- Added a strict local OpenCode TUI contract that enumerates the stable 50-key vocabulary for OpenCode `1.18.9`, rejects unsupported root/theme keys, fixed-color violations, missing definitions, and unresolved references, and limits phase-one output to the approved 15 TUI-shell keys.
- Added core-backed readable definitions for primary, secondary, accent, status, text, background, panel, element, and border relationships.
- Added deterministic generation of exactly `themes/one-dark-vivid-nights.json` with the public schema URL, `defs`, and definition references for every emitted key.
- Added package metadata, document, core-provenance, rendering, and generated-artifact tests.
- Staged a disposable project-local review at `/tmp/opencode/one-dark-vivid-nights-phase-1/.opencode/` with a byte-identical artifact and `tui.json` selecting `one-dark-vivid-nights`.
- Updated the compatibility target from the planned `1.18.7` to installed OpenCode `1.18.9`; the researched stable vocabulary remains compatible.

## Changed Files

- `packages/opencode/package.json` — private TUI-only generator metadata and package scripts.
- `packages/opencode/tsconfig.json` — package TypeScript configuration.
- `packages/opencode/src/theme-contract.ts` — strict stable-key document and reference validation.
- `packages/opencode/src/definitions.ts` — core-backed phase-one definitions.
- `packages/opencode/src/theme-document.ts` — TUI shell document mappings.
- `packages/opencode/src/render.ts`, `generated.ts`, `generate.ts`, `theme-file.ts`, `check-generated.ts`, and `verify-opencode.ts` — deterministic artifact lifecycle.
- `packages/opencode/test/` — phase-one contract, document, and generated-artifact coverage.
- `packages/opencode/themes/one-dark-vivid-nights.json` — tracked generated artifact.
- `packages/opencode/README.md` — installation, selection, truecolor, troubleshooting, and rollback instructions.
- `pnpm-lock.yaml` — workspace importer entry.

## Automated Evidence

| Command | Result |
|---|---|
| `opencode --version` | PASS — `1.18.9` |
| `printf '%s\n' "$COLORTERM"` | PASS — `truecolor` |
| `pnpm --filter one-dark-vivid-nights-opencode typecheck` | PASS |
| `pnpm --filter one-dark-vivid-nights-opencode test` | PASS — 3 files, 10 tests |
| `pnpm --filter one-dark-vivid-nights-opencode generate` | PASS — wrote exactly `themes/one-dark-vivid-nights.json` |
| `pnpm --filter one-dark-vivid-nights-opencode check-generated` | PASS |
| `pnpm --filter one-dark-vivid-nights-opencode verify:opencode` | PASS — metadata, inventory, freshness, and determinism |
| `cmp packages/opencode/themes/one-dark-vivid-nights.json /tmp/opencode/one-dark-vivid-nights-phase-1/.opencode/themes/one-dark-vivid-nights.json` | PASS — staged review artifact byte-identical |
| `opencode debug config` in staged project | PASS — project configuration resolved with `theme: "one-dark-vivid-nights"` |
| `pnpm validate` | PASS — core, VS Code, Zed, and OpenCode package workflows |
| `openspec validate add-opencode-theme --strict --json` | PASS |
| `git diff --check` | PASS |

## Engineering Quality Assessment

- **DRY:** `packages/core` remains the only palette source. The OpenCode generated `defs` map contains values resolved from core, and theme entries reference definitions rather than repeat raw colors.
- **KISS:** The adapter is a static TUI JSON generator with no plugin or runtime integration. The phase-one document contains only the interface/status shell keys; Markdown, syntax, and diff work remains deliberately phase 2.
- **Single responsibility:** Contracts validate document shape and references; definitions map core; document composition maps OpenCode roles; renderer/generator/checker/verifier own artifact lifecycle responsibilities.
- **Dependency direction:** OpenCode imports only `@one-dark-vivid-nights/core`; it does not import VS Code, Zed, OpenCode runtime code, or external generated themes.
- **Compatibility:** The local stable 50-key vocabulary targets installed OpenCode `1.18.9`; optional runtime-only keys are excluded because public schema deployment is not stable for them.

## Risks and Deferred Work

- OpenCode’s public schema is mutable and has historically differed from runtime types; local offline contracts remain the enforcement point.
- The phase-one artifact has only 15 shell keys. Markdown, global syntax, and diffs are intentionally deferred to phase 2 and should not be visually approved yet.
- Terminal emulator, font, and contrast behavior can change perception even with truecolor support.
- No global user theme was installed or modified. The stage lives only in `/tmp/opencode` and can be removed without changing repository or user configuration.

## Native Review Checklist

From the staged review project:

```sh
cd /tmp/opencode/one-dark-vivid-nights-phase-1
opencode
```

Confirm the selected theme is **one-dark-vivid-nights**, then inspect:

1. Conversation text and muted supporting text.
2. Navigation, dialogs, menus, panels, and selectable elements.
3. Primary, secondary, and accent controls.
4. Focus and border hierarchy.
5. Error, warning, success, and informational states.
6. Truecolor fidelity in the current terminal.

Rollback: exit OpenCode and remove `/tmp/opencode/one-dark-vivid-nights-phase-1`; no user OpenCode configuration has been changed.

## Approval

**Approved on 2026-07-28.** User approval: "phase 1 approved, continue to phase 2."

The user also reviewed OpenCode's built-in `one-dark` syntax behavior and confirmed no mapping change is needed: phase 2 will retain the planned Vivid Nights definitions for the same global syntax-role relationship. This approval did not publish or globally install anything.
