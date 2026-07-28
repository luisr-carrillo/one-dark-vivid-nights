# Phase 4 Verification — Hardening And Final Private Verification

**Status:** Approved

## Scope

- Generated-artifact verification rejects missing, stale, or unexpected theme files.
- Hermetic VSIX verification packages to a unique temporary directory, reads that exact
  archive with `fflate`, and checks a manifest-derived runtime allowlist.
- Root command surface now includes build, generate, check-generated, format, lint,
  typecheck, test, validate, package, inspect:vsix, and verify:vsix.
- Root commands support frozen installation, generation, validation, root packaging,
  exact root-VSIX inspection, and hermetic temporary-VSIX inspection. Hosted continuous
  integration is intentionally deferred for private local use.
- Documentation covers architecture, color semantics, provenance, install, review,
  rollback, deferred language support, and deferred publication.

## Changed Files

Root: `README.md`, `package.json`, `pnpm-lock.yaml`.

Documentation: `docs/architecture.md`, `docs/color-semantics.md`,
`docs/verification.md`, updated `docs/provenance.md` and extension `README.md`.

VS Code hardening: `src/generated.ts`, `src/check-generated.ts`, `src/vsix.ts`,
`src/verify-vsix.ts`, `src/inspect-vsix.ts`; updated `src/generate.ts` and package
scripts; `test/hardening.test.ts`.

Change artifacts: updated proposal, design, specs, tasks, prior verification reports,
and this report.

## Final Automated Evidence

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile --force` | PASS — lockfile install completed cleanly |
| `pnpm generate` twice | PASS — identical SHA-256 `e186acfa7d4978a1418a32e018fa26cb7ca01b2c391db7ca00325efac3452ba6` |
| `pnpm check-generated` | PASS — exactly one current generated theme artifact |
| `pnpm validate` | PASS — build, typecheck, oxlint, Oxfmt, 97 core + 38 VS Code tests, generated check |
| `pnpm package` | PASS — fresh `one-dark-vivid-nights-0.1.0.vsix`, 7 files, 12.11 KB |
| `pnpm inspect:vsix` | PASS — exact root archive allowlist verified with `fflate` |
| `pnpm verify:vsix` | PASS — unique temporary archive allowlist verified with `fflate` |
| `code --install-extension … --force` | PASS — exact root VSIX installed; extension listed as `luisr-carrillo.one-dark-vivid-nights` |
| `openspec validate establish-theme-monorepo` | PASS |

The final findings pass added direct rejection tests for missing, stale, and unexpected
generated output and for missing or unexpected VSIX entries. It also corrected the
JavaScript fixture formatting issue that had invalidated the earlier `pnpm validate`
evidence.

## VSIX Runtime Allowlist

The exact root archive and the separate temporary archive both contain only:

```text
[Content_Types].xml
extension.vsixmanifest
extension/LICENSE.txt
extension/NOTICE.md
extension/package.json
extension/readme.md
extension/themes/one-dark-vivid-nights-color-theme.json
```

No core source, adapter source, test, fixture, dependency, lockfile, or generated
development artifact is present.

## Final Quality Review

- **DRY:** `renderGeneratedTheme()` is the one renderer used by generation and freshness
  checks. `inspectVsix()` is the one archive-inspection path used for both exact and
  temporary VSIX checks. Colors remain core-owned; adapter source contains no hex
  literals.
- **KISS:** generation is one write entry point; freshness is one check entry point;
  archive verification is one small module using a JavaScript ZIP reader. No task runner,
  publish abstraction, platform runtime, or shell ZIP dependency was introduced.
- **Script simplification:** standalone `typecheck`, `test`, and `check-generated` keep
  their one-build fresh-checkout prerequisite. Compound `validate` now builds once then
  invokes workspace leaf scripts directly; compound `package` generates once then invokes
  direct leaf checking and packaging. This removes repeated root-wrapper builds.
- **Single responsibility:** immutable core, workbench mapping, syntax matrix, renderer,
  generated-artifact checker, archive inspector, and CLI entry points remain separated.
- **Dependency direction:** core imports no adapter. VS Code source imports core only;
  the generated JSON is never read as source. VSIX output excludes all development code.
- **Intentional accepted duplication:** the 272-rule symbolic compatibility matrix is
  intentionally large because selector order is behavioral. Its size is user-approved,
  source-fingerprinted, core-color-backed, and documented in provenance. The phase report
  renders the concept matrix for evidence; `concepts.ts` remains the machine-checked
  source.

## Final Manual Checklist

After **Developer: Reload Window**:

1. Confirm persistent canvas, active-tab surface with light bottom indicator, focused
   controls, elevated popups, inlay hints, terminal ANSI, diagnostics, and VCS states.
2. Confirm errors and warnings show one wavy squiggle only.
3. Inspect supported fixture types: TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown,
   JavaScript, SCSS, TOML, Vue, XML, and YAML.
4. Use **Developer: Inspect Editor Tokens and Scopes** for TypeScript semantic before/
   after comparison, plus Vue/XML grammar scopes.
5. Confirm the extension can be removed by selecting another theme and running
   `code --uninstall-extension luisr-carrillo.one-dark-vivid-nights`.

## Residual Risks

- Vue and XML grammar scope names can vary by installed extension; final manual scope
  inspection remains required.
- Go and Lua are deliberately deferred without dedicated fixture coverage.
- The compatibility matrix is tied to the reviewed Night Flat/Vivid behavior. Grammar
  upgrades require fresh fixture evidence before selector edits.
- Nothing has been published to npm, the VS Code Marketplace, or any other registry.

## Approval

Final private-use validation was approved in conversation. This approval does not
publish anything.

**Approval text:** "Approved phase 4."

**Approval date:** 2026-07-27
