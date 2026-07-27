## 1. Phase 1 - Workspace And Shared Core

- [x] 1.1 Convert the root into a private pnpm workspace, add the core and VS Code package directories, establish shared TypeScript configuration, and add root scripts without introducing a task orchestrator.
- [x] 1.2 Select, pin, and configure the minimal TypeScript, test, formatting, and linting toolchain; document the DRY, KISS, and single-responsibility rules; and ensure all project scripts invoke workspace-local tools through pnpm.
- [x] 1.3 Create the private `@onedark-vivid-nights/core` package with typed exports and no platform dependencies.
- [x] 1.4 Implement deeply immutable platform-neutral contracts for the approved surfaces, syntax roles, interactions, diagnostics, version-control states, and complete terminal ANSI palette, using `#7f848e` as the only comment color.
- [x] 1.5 Add core validation and tests for exact approved colors, RGB/RGBA formats, required role completeness, nested immutability, single-theme cardinality, and absence of VS Code identifiers or style directives.
- [x] 1.6 Add the project MIT license and provenance notices for Atom One Dark and Binaryify One Dark Pro, explicitly documenting independent branding and the old repository's color-reference-only role.
- [x] 1.7 Run every phase 1 automated check and create `verification/phase-1.md` with scope, changed files, command results, complete palette and package-boundary review instructions, an engineering-quality review for duplication, complexity, responsibilities, and dependency direction, risks, and status `Awaiting human approval`.
- [x] 1.8 **USER-ONLY GATE:** Stop all implementation. The user must review phase 1 and explicitly approve it in conversation. Only after that approval may the implementer record the approval text and date in `verification/phase-1.md`, mark this task complete, and begin any phase 2 task. The implementer MUST NOT self-approve or infer approval.

## 2. Phase 2 - VS Code Workbench And Local Package

- [x] 2.1 Select and record the minimum supported VS Code version and intended local extension identifier, then establish a version-compatible source for validating emitted workbench color IDs.
- [x] 2.2 Create the VS Code extension manifest and package metadata for exactly one static `vs-dark` theme with no activation code, commands, runtime settings, variants, or Markdown preview contribution.
- [x] 2.3 Author workbench, interaction, diagnostic, version-control, and integrated-terminal mappings from core roles, including `#3e4452` generic focus, initial `#b4b4b4` active-tab border, `#528bff` cursor, and `#67769660` editor selection.
- [x] 2.4 Implement deterministic TypeScript theme rendering, write and track the native VS Code JSON artifact, and ensure adapters contain no parallel raw-color palette.
- [x] 2.5 Add validation for manifest invariants, supported workbench IDs, complete color resolution, theme document shape, deterministic rendering, and active-tab border distinction.
- [x] 2.6 Add local VSIX packaging with `@vscode/vsce`, install the package locally for review, and confirm the extension loads without runtime dependencies or activation.
- [x] 2.7 Run every phase 2 automated check and create `verification/phase-2.md` with command results, an engineering-quality review for duplicated mappings, unnecessary indirection, mixed responsibilities, and dependency direction, and a manual checklist for primary surfaces, active and inactive tabs, focus, selection, menus, command palette, widgets, diagnostics, version-control decorations, and integrated terminal.
- [ ] 2.8 **USER-ONLY GATE:** Stop all implementation. The user must install and visually validate phase 2, including deciding whether the initial `#b4b4b4` active-tab border is acceptable, and explicitly approve in conversation. Only after approval may the implementer record the approval text, accepted color adjustments, and date in `verification/phase-2.md`, mark this task complete, and begin any phase 3 task.

## 3. Phase 3 - Independently Authored Syntax Behavior

- [ ] 3.1 Create representative TypeScript, TSX, JSON, JSONC, HTML, CSS, and Markdown fixtures plus a concept matrix that maps each exercised construct to its expected core syntax role.
- [ ] 3.2 Author an ordered generic TextMate baseline for comments, strings, numbers, constants, variables, properties, functions, types, keywords, operators, punctuation, markup, interpolation, and invalid syntax without copying One Dark Pro's historical rule list.
- [ ] 3.3 Add comprehensive, purpose-named TypeScript and TSX TextMate refinements for declarations, readonly constants, parameters, properties, functions, methods, classes, interfaces, type aliases, generics, enums, decorators, imports, exports, JSX, and template interpolation.
- [ ] 3.4 Add focused JSON, JSONC, HTML, CSS, and Markdown refinements only where fixture inspection demonstrates that the generic baseline is insufficient.
- [ ] 3.5 Enable semantic highlighting and author semantic-token mappings that preserve the approved TypeScript and TSX relationships before and after language-service activation.
- [ ] 3.6 Add syntax invariants and tests that require all comments to use `#7f848e`, prohibit bold and italic, restrict underline to semantic links or markup, preserve ordered-rule determinism, and associate every required fixture concept with an expected role.
- [ ] 3.7 Regenerate the tracked theme, package a review VSIX, and verify representative TextMate and semantic mappings with VS Code's token and scope inspection tools.
- [ ] 3.8 Run every phase 3 automated check and create `verification/phase-3.md` with command results, the completed concept matrix, an engineering-quality review for duplicated selectors, over-generalized rules, and mixed responsibilities, token/scope inspection instructions, before-and-after semantic-token checks, screenshots or evidence references, risks, and status `Awaiting human approval`.
- [ ] 3.9 **USER-ONLY GATE:** Stop all implementation. The user must visually inspect the supported fixtures and token behavior, then explicitly approve phase 3 in conversation. Only after approval may the implementer record the approval text, accepted limitations, and date in `verification/phase-3.md`, mark this task complete, and begin any phase 4 task.

## 4. Phase 4 - Hardening And Final Private Verification

- [ ] 4.1 Add generated-artifact checks that compare in-memory output with tracked content and reject missing, stale, or unexpected files in generated output directories.
- [ ] 4.2 Add hermetic VSIX verification that packages to a unique temporary path, inspects that exact archive with a cross-platform JavaScript ZIP reader, and enforces an explicit runtime-file allowlist derived from the manifest.
- [ ] 4.3 Complete root-level build, generate, check-generated, format, lint, typecheck, test, validate, and package commands and run them in clean dependency order; add continuous integration without any publication credential or publish step.
- [ ] 4.4 Complete project and extension documentation for architecture boundaries, color semantics, provenance, local VSIX installation, visual verification, rollback, and deferred publication.
- [ ] 4.5 Review the complete implementation for duplicated sources of truth, unnecessary abstraction or indirection, mixed module or function responsibilities, and dependency-direction violations; simplify the code and document any intentionally accepted duplication before final validation.
- [ ] 4.6 Perform a clean installation and full validation run, regenerate from source, prove byte-identical output, package a fresh VSIX, inspect its contents, and install that exact artifact in VS Code.
- [ ] 4.7 Create `verification/phase-4.md` with all automated evidence, clean-install results, the final DRY, KISS, and single-responsibility assessment, final manual workbench and syntax checklist, residual risks, confirmation that nothing was published, and status `Awaiting human approval`.
- [ ] 4.8 **USER-ONLY FINAL GATE:** Stop all implementation. The user must complete final private-use validation and explicitly approve in conversation. Only after approval may the implementer record the approval text and date in `verification/phase-4.md`, mark this task complete, and declare the change implementation complete. Approval MUST NOT trigger npm or marketplace publication.
