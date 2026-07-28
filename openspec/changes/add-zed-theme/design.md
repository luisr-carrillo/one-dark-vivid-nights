## Context

The repository has one approved platform-neutral theme in `@one-dark-vivid-nights/core` and one generated VS Code adapter. The dependency direction is deliberately one-way: core owns canonical colors and semantic intent, while each adapter owns native platform identifiers and generated output. Zed 1.12.0 is installed on Windows and reachable from the WSL development environment; it supports local theme-only dev extensions through an `extension.toml` manifest and theme files conforming to schema version `0.2.0`.

Zed does not consume VS Code workbench identifiers, TextMate selectors, or semantic-token selectors. Its UI uses native semantic style keys, and syntax colors resolve from Tree-sitter highlight captures. The approved visual relationships can therefore be shared, but the VS Code adapter's 296-rule ordered compatibility behavior cannot and should not become an input to Zed.

The existing source fixtures are editor-neutral in content but live under `fixtures/vscode`. The shared verification specification also hardcodes the phase structure and inspection language from the first VS Code change. This change needs to generalize those names and requirements without changing the approved VS Code artifact.

## Goals / Non-Goals

**Goals:**

- Add one private, locally installable, static Zed dark theme generated from core.
- Preserve Vivid Nights visual intent using native Zed UI, status, terminal, and syntax concepts.
- Keep core and adapters independent, with no copied palette or generated JSON as source.
- Reuse the thirteen existing fixture files while maintaining adapter-specific concept evidence.
- Produce deterministic, tracked, offline-verifiable Zed output.
- Validate the adapter through three ordered automated and user-only visual approval phases.
- Keep the package structurally suitable for a later publication change without publishing now.

**Non-Goals:**

- Reproducing VS Code selector order or every VS Code-specific syntax distinction.
- Changing the approved core palette or adding Zed-only semantic roles to core.
- Adding light variants, runtime settings, commands, language support, icon themes, Rust, or WASM.
- Publishing to the Zed extension registry or automating registry submission.
- Guaranteeing fixture rendering when no compatible Zed grammar is installed.

## Decisions

### 1. Add a sibling theme-only workspace adapter

The new package lives at `packages/zed` and declares `@one-dark-vivid-nights/core` as a private workspace development dependency. It contains `extension.toml`, package metadata, authored TypeScript source, tests, documentation, notices, and one generated file under `themes/`. It has no dependency on `packages/vscode`, no Rust crate, and no runtime entry point.

```text
packages/core
     |
     +--------------------+
     |                    |
     v                    v
packages/vscode      packages/zed
     |                    |
     v                    v
VS Code JSON         Zed theme-family JSON
```

Alternative considered: convert the generated VS Code theme through an external importer. Rejected because generated platform JSON is not source, the conversion would inherit VS Code-specific behavior, and it would bypass core.

Alternative considered: create a standalone Zed repository. Rejected because the private core and deterministic workspace tooling are already the canonical build context. Zed's publication workflow can later reference a monorepo subdirectory if publication is approved.

### 2. Author a typed Zed document from focused mappings

The adapter separates native concerns into focused modules: Zed document types, UI/style mappings, syntax capture mappings, color serialization, document composition, deterministic rendering, generated-file checking, and extension metadata validation. The composed family has author `luisr-carrillo`, family name `One Dark Vivid Nights`, and exactly one dark theme of the same name.

The generated document references `https://zed.dev/schema/themes/v0.2.0.json`. Local TypeScript types and focused invariants validate the subset the project emits; generation and tests do not fetch the remote schema. Unknown or newly required Zed behavior is handled by a future versioned change rather than accepting network-dependent validation.

Alternative considered: vendor the complete Zed JSON schema and add a general schema-validation dependency. Rejected for the initial adapter because the emitted shape is small, TypeScript and focused tests cover authored keys, and a vendored third-party schema would add maintenance and attribution surface without validating visual behavior.

### 3. Normalize colors only at the Zed serialization boundary

Core remains unchanged and continues to expose normalized RGB and RGBA colors. A small Zed serializer appends `ff` to opaque `#RRGGBB` values and preserves existing `#RRGGBBAA` values, yielding lowercase explicit RGBA strings throughout generated Zed JSON. Mapping modules receive core values and never contain raw color literals.

Zed-only concepts use the nearest existing semantic role. Created and success use the added state; conflict and warning use warning; renamed uses renamed; hidden, ignored, predictive, and unreachable use existing muted or ignored meanings. Their backgrounds remain neutral Vivid Nights surfaces and their borders use the corresponding state color. Collaboration player arrays are omitted rather than inventing unapproved identities; Zed may supply platform defaults.

Alternative considered: add every Zed status and collaboration concept to core. Rejected because those concepts have no demonstrated second adapter use and would make core less platform-neutral.

### 4. Preserve native Zed surface semantics, not VS Code key parity

The style map follows Zed's own semantic categories. Core chrome, canvas, active, elevated, selected, boundaries, content, interaction, diagnostics, version control, and terminal domains map directly where concepts align. Optional keys are emitted when they have a clear approved role; keys without a sound relationship are omitted rather than assigned arbitrary syntax hues.

The phase 1 visual gate decides whether the resulting active tabs, panels, focus states, selections, menus, command interface, diagnostics, version-control decorations, and terminal preserve the approved hierarchy. Any accepted adjustment must resolve through core and be recorded before approval.

Alternative considered: start from Zed's built-in One Dark JSON and replace colors. Rejected because it would make a third-party generated artifact an implicit source of truth and preserve choices that were not approved for Vivid Nights.

### 5. Use a compact Zed capture-to-role matrix

Zed syntax maps its native capture names to core roles. The initial relationship is:

| Zed concepts | Core role |
| --- | --- |
| `comment`, `comment.doc` | `comment` |
| `variable` | `variable` |
| `variable.parameter`, `primary`, punctuation, namespace, embedded | `foreground` |
| `property` | `property` |
| `type` | `type` |
| `function`, `constructor`, `variant` | `function` or `constructor` |
| `enum` | `enumMember` |
| constants, booleans, numbers, special variables | `constant` or `number` |
| strings and literal text | `string` |
| string escapes | `escape` |
| keywords and preprocessor captures | `keyword` |
| operators | `operator` |
| tags, titles, and markup punctuation | `variable` |
| attributes and selectors | `constant` |

Every entry emits only a color. Font style and weight fields are omitted so the adapter cannot introduce italic, oblique, or bold presentation. Schema `0.2.0` has no underline property, so the one semantic markup underline retained in VS Code cannot be represented in Zed; this is an explicit platform limitation.

Alternative considered: port the VS Code TextMate compatibility matrix. Rejected because Zed grammars do not consume TextMate scope selectors and the result would be dead, misleading complexity.

### 6. Move fixture source to a platform-neutral directory

The existing fixture files move without content changes from `fixtures/vscode` to `fixtures/syntax`. VS Code references and documentation are updated to the new path. Each adapter retains its own concept matrix because expected platform captures and limitations can differ even when both matrices resolve to core roles.

This is intentional platform-specific duplication of evidence, not duplication of source or palette. Tests require every concept marker to exist in the shared fixture and every required language to have Zed evidence. The phase 2 report identifies which languages need third-party Zed grammar extensions and records installed visual inspection results.

Alternative considered: duplicate fixtures under `fixtures/zed`. Rejected because identical source evidence would drift. Alternative considered: place one universal concept matrix in core. Rejected because platform grammars expose different concepts and core must not own editor identifiers.

### 7. Integrate with recursive workspace checks and add Zed-specific verification

The existing root `generate`, `check-generated`, `typecheck`, `test`, and `validate` commands already recurse through workspace packages and will include Zed when corresponding package scripts exist. A root `verify:zed` command performs Zed metadata, document, generated-inventory, and deterministic-output checks. VSIX packaging commands remain explicitly VS Code behavior; Zed local installation uses its package directory and does not invent an archive format.

The generated checker permits exactly `themes/one-dark-vivid-nights.json`, compares tracked bytes with in-memory rendering, and rejects missing, stale, malformed, or unexpected files. Tests also prove rejection paths with temporary directories. No command publishes or depends on a pre-existing generated artifact.

Alternative considered: add a generic cross-platform packaging abstraction. Rejected because VS Code produces a VSIX while Zed loads a directory; their packaging semantics are not reusable.

### 8. Use three hard user-only gates

Implementation proceeds through:

1. Zed package, generation, UI/status/terminal mapping, local dev installation, and workbench approval.
2. Shared fixture migration, Zed syntax mapping, grammar inspection, and syntax approval.
3. Hardening, complete documentation, clean validation, exact local installation, and final private-use approval.

Each phase ends with `verification/phase-N.md`, automated evidence, engineering-quality review, native manual checklist, risks, and status `Awaiting human approval`. The implementer stops at every gate and records approval text and date only after explicit user approval in conversation.

Alternative considered: reuse the original four phase names. Rejected because workspace and core are complete; phase definitions should reflect the material work while preserving approval rigor.

## Risks / Trade-offs

- **Zed captures collapse distinctions that VS Code can express** -> Prefer the documented role that preserves overall visual intent and record accepted differences at the syntax gate.
- **Some of the thirteen languages require separate Zed grammar extensions** -> Identify exact extensions during phase 2 and distinguish unavailable grammar evidence from mapping defects.
- **Zed schema or style keys can evolve after `0.2.0`** -> Pin the schema URL and installed Zed version in evidence; update them only through an explicit compatibility change.
- **Windows Zed must load a dev extension from a WSL workspace path** -> Document the working `\\wsl.localhost` path, verify installation in Zed 1.12.0, and include log-based troubleshooting.
- **Moving fixture paths can regress VS Code tests or documentation** -> Move files without edits, update all references atomically, and require unchanged generated VS Code output.
- **A complete style map can become mechanical duplication** -> Emit only sound native mappings, group them by responsibility, and rely on core values rather than abstraction around every key.
- **Omitted collaboration colors may inherit Zed defaults** -> Accept this as out of scope for private single-user use and revisit only after collaboration creates a concrete requirement.

## Migration Plan

1. Add and approve the Zed package and UI mapping while fixtures remain in their current location.
2. Move fixture files to `fixtures/syntax`, update VS Code references, add Zed syntax evidence, and prove VS Code generated output remains byte-identical.
3. Complete generated checks, root integration, documentation, and clean local validation; install the exact package directory as a Zed dev extension and grant final approval.

Rollback during an unapproved phase consists of reverting that phase's changes. Local runtime rollback consists of selecting another Zed theme and uninstalling the dev extension. No data, registry, or published-package migration exists.

## Open Questions

- Confirm during phase 2 which installed or marketplace Zed grammar extension supplies SCSS, TOML, Vue, XML, and YAML capture inspection where the base installation does not.
- Confirm the durable Windows-visible WSL path presented by Zed's dev-extension picker; this affects documentation only and does not change package structure.
