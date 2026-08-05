# Phase 3 Verification: OpenCode Hardening and Final Private Review

**Status:** Approved for private use

**Scope:** Tasks 3.1 through 3.6 harden the private OpenCode `1.18.9` TUI theme, integrate
it with the root workspace workflows, document the three sibling adapters, and prepare an
isolated final private-review stage. Task 3.7 records the completed user-only final gate.

## Completed Work

- The generated-artifact checker rejects missing, stale, malformed, non-file, unsupported,
  incomplete, unresolved-reference, circular-reference, non-core raw-definition, and
  unexpected-output cases before an artifact can be approved.
- `assertThemeDocument` now verifies that every raw definition resolves to an existing core
  color leaf. All OpenCode theme values still remain definition references.
- `packages/opencode/test/hardening.test.ts` covers every output rejection path using fresh
  `mkdtempSync` directories under the system temporary directory; no canonical artifact is
  mutated by those negative cases.
- Root workspace recursion now includes OpenCode in generation, generated-output checks,
  typechecking, tests, linting, formatting, and validation. Root `verify:opencode` is an
  explicit offline verification command parallel to `verify:zed`.
- Root documentation now describes VS Code, Zed, and OpenCode as sibling adapters and gives
  explicit private global/project-local installation, selection, truecolor, precedence,
  update, troubleshooting, rollback, OpenCode `1.18.9`, and no-publication guidance.
- The completed implementation review found no duplicate palette source, unnecessary
  abstraction, mixed lifecycle responsibility, sibling-adapter import, generated-theme input,
  unstable runtime dependency, plugin capability, or publication behavior. Phase-2 mappings
  and all existing VS Code/Zed artifact semantics remain unchanged.

## Automated Evidence

| Command | Result |
| --- | --- |
| `pnpm install --force --offline --frozen-lockfile` | PASS — forced offline frozen-lockfile install; all five workspaces already up to date. |
| `pnpm --filter one-dark-vivid-nights-opencode test` | PASS — 4 files, 24 tests; includes isolated hardening cases. |
| `pnpm --filter one-dark-vivid-nights-opencode typecheck` | PASS |
| `pnpm --filter one-dark-vivid-nights-opencode check-generated` | PASS |
| `pnpm --filter one-dark-vivid-nights-opencode verify:opencode` | PASS — metadata, 50-key vocabulary, references, provenance, current artifact, determinism. |
| `pnpm format:check && pnpm lint && git diff --check` | PASS |
| `pnpm verify:opencode` | PASS — root offline OpenCode verifier. |
| `pnpm validate` | PASS — build, parity typecheck/test, all workspace typechecks/tests/check-generated, lint, format, Zed, and OpenCode verification. |
| `pnpm verify:vsix` | PASS — exact temporary VSIX runtime allowlist verified. |
| `pnpm verify:zed` | PASS — exact Zed manifest, document, inventory, and determinism verifier. |
| `opencode --version` | PASS — `1.18.9` |
| `printf '%s\n' "$COLORTERM"` | PASS — `truecolor` |

## Deterministic Generation and Existing-Adapter Preservation

The following command was run from the repository root. Its two `pnpm generate` executions
produced identical SHA-256 output before, between, and after generation:

```sh
first="$(sha256sum packages/vscode/themes/one-dark-vivid-nights-color-theme.json packages/zed/themes/one-dark-vivid-nights.json packages/opencode/themes/one-dark-vivid-nights.json)"
pnpm generate
second="$(sha256sum packages/vscode/themes/one-dark-vivid-nights-color-theme.json packages/zed/themes/one-dark-vivid-nights.json packages/opencode/themes/one-dark-vivid-nights.json)"
pnpm generate
third="$(sha256sum packages/vscode/themes/one-dark-vivid-nights-color-theme.json packages/zed/themes/one-dark-vivid-nights.json packages/opencode/themes/one-dark-vivid-nights.json)"
test "$first" = "$second" && test "$second" = "$third"
```

```text
4bd6c1c381a0f6f1eeced655950550d4e46fa2804cc7c0260a93744fdcd180db  packages/vscode/themes/one-dark-vivid-nights-color-theme.json
c984cd6ba07a47c3976c74c354320589dab3caab68e015f623f55dc91e608e60  packages/zed/themes/one-dark-vivid-nights.json
66af722bd006e00bbdd08bae03ae5116187be2cae1d5bcd31bf1249f923fc4dd  packages/opencode/themes/one-dark-vivid-nights.json
```

`git diff --exit-code -- packages/vscode/themes/one-dark-vivid-nights-color-theme.json packages/zed/themes/one-dark-vivid-nights.json` passed after regeneration. No existing VS Code or Zed generated artifact changed.

## Engineering-Quality Assessment

- **DRY:** Core remains the only raw-color source. The contract derives its approved-color
  set from core leaves; generated definitions remain traceable to the same source.
- **KISS:** One static JSON artifact, one focused contract, and one direct verifier cover the
  supported TUI format without runtime integration, network schema loading, or variants.
- **Single responsibility:** document validation owns shape/reference/provenance checks;
  artifact checking owns filesystem/freshness checks; rendering/generation own deterministic
  output; package verification composes those checks.
- **Dependency direction:** OpenCode imports only core and local modules. It has no VS Code,
  Zed, OpenCode runtime, plugin, external theme, or runtime dependency.

## Installation, Staging, and Rollback

The exact final private-review stage is:

```text
/tmp/opencode/one-dark-vivid-nights-phase-3
```

It contains `.opencode/themes/one-dark-vivid-nights.json` and `.opencode/tui.json` with
`"theme": "one-dark-vivid-nights"`. The stage was created without modifying global OpenCode
configuration. The following check passed, with the same OpenCode hash on both paths:

```sh
cmp packages/opencode/themes/one-dark-vivid-nights.json \
  /tmp/opencode/one-dark-vivid-nights-phase-3/.opencode/themes/one-dark-vivid-nights.json
sha256sum packages/opencode/themes/one-dark-vivid-nights.json \
  /tmp/opencode/one-dark-vivid-nights-phase-3/.opencode/themes/one-dark-vivid-nights.json
```

```text
66af722bd006e00bbdd08bae03ae5116187be2cae1d5bcd31bf1249f923fc4dd  packages/opencode/themes/one-dark-vivid-nights.json
66af722bd006e00bbdd08bae03ae5116187be2cae1d5bcd31bf1249f923fc4dd  /tmp/opencode/one-dark-vivid-nights-phase-3/.opencode/themes/one-dark-vivid-nights.json
```

`opencode debug config` exited successfully from the staged project. For later explicit
private global use, copy the canonical artifact to
`~/.config/opencode/themes/one-dark-vivid-nights.json` and select it in
`~/.config/opencode/tui.json`; for project-only use, copy it to
`.opencode/themes/one-dark-vivid-nights.json` and select it in `.opencode/tui.json`.
Project-local discovery takes precedence. Neither global installation nor global configuration
mutation was performed in this phase.

To roll back the review, exit OpenCode and remove
`/tmp/opencode/one-dark-vivid-nights-phase-3`. To roll back an explicit later private install,
select another theme and delete the copied JSON at the relevant global or project-local path.

## Final Human TUI Checklist

From `/tmp/opencode/one-dark-vivid-nights-phase-3`, run `opencode` in the confirmed truecolor
terminal and verify `one-dark-vivid-nights` is selected. Inspect:

1. Conversation text, tool output, navigation, dialogs, menus, panels, selections, focus, and statuses.
2. Markdown headings, link labels and destinations, code, block quotes, emphasis, strong text, lists, images, and rules.
3. Global syntax comments, keywords, functions, variables, strings, numbers, types, operators, and punctuation.
4. Diff added, removed, context, hunk-header, highlighted, line-number, and background regions.
5. Project-local precedence over any existing global selection and the rollback procedure above.

## Residual Compatibility and Schema-Drift Risk

- The public OpenCode schema is mutable and can diverge from runtime types. This adapter pins
  the strict offline 50-key public-schema/runtime intersection for OpenCode `1.18.9`; future
  upstream key changes require a deliberate adapter update and renewed private review.
- Terminal emulator, font, contrast, and color settings can affect visual perception despite
  confirmed truecolor support. The final native checklist remains the required compatibility
  evidence.

## Publication Confirmation

No network fetch, npm publish, marketplace upload, Zed extension publication, OpenCode plugin
publication, or OpenCode theme publication was run. The only dependency command was explicitly
offline. The staged artifact is a local `/tmp` copy only.

## Final Approval

**Date:** 2026-08-04

The user explicitly approved phase 3 in conversation with: "approved". This completes final
private-use validation. The approval did not trigger npm, OpenCode plugin or theme publication,
or any other registry action.

## Final Checklist

- [x] Strict negative validation paths are covered by isolated temporary-directory tests.
- [x] Core provenance, exact 50-key inventory, references, freshness, and output inventory verify offline.
- [x] Root generation/check/typecheck/test/lint/format/validate include OpenCode.
- [x] Root `verify:opencode`, exact VSIX verification, and Zed verification pass.
- [x] Two full regenerations are byte-identical; existing VS Code/Zed artifacts remain unchanged.
- [x] Final private artifact is staged byte-identically without global configuration mutation.
- [x] Documentation covers three sibling adapters and OpenCode installation/operation/rollback.
- [x] User completed the final native TUI checklist and explicitly approved phase 3 (task 3.7 only).
