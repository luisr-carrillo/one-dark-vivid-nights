## Purpose

Define the private, theme-only Zed adapter for One Dark Vivid Nights.

## Requirements

### Requirement: Single private Zed theme extension

The Zed package SHALL provide a private theme-only extension with identifier `one-dark-vivid-nights-theme` and exactly one dark theme named `One Dark Vivid Nights`. The extension MUST NOT contain Rust, WASM, language support, runtime commands, settings, variants, or other extension capabilities.

#### Scenario: Zed extension metadata is inspected

- **WHEN** the Zed extension manifest and theme family are validated
- **THEN** they identify exactly one dark theme named `One Dark Vivid Nights`
- **AND** no runtime or non-theme extension capability is declared

### Requirement: Build-time use of the shared core

The Zed source SHALL resolve every authored color through `@one-dark-vivid-nights/core` and MUST NOT import the VS Code adapter, consume generated theme JSON as source, or maintain a parallel raw-color palette. The adapter SHALL serialize opaque RGB core colors as explicit Zed RGBA values while preserving existing core alpha values.

#### Scenario: Zed theme is generated

- **WHEN** the Zed generation command runs
- **THEN** every emitted color resolves from a core semantic role or named core palette value
- **AND** each emitted color uses normalized `#RRGGBBAA` notation

### Requirement: Native Vivid Nights Zed interface

The generated theme SHALL map Zed backgrounds, surfaces, elements, borders, text, icons, tabs, panels, editor, gutters, scrollbars, search states, and focus states to the approved Vivid Nights visual relationships. Platform-specific Zed states SHALL use the closest existing semantic role or named core palette value and MUST NOT cause new platform-specific roles to be added to core without demonstrated cross-adapter reuse.

#### Scenario: Zed workbench theme is loaded

- **WHEN** the generated theme is selected in Zed
- **THEN** primary workbench and editor surfaces preserve the approved near-black hierarchy
- **AND** active, selected, hovered, focused, muted, and elevated states remain visually distinguishable

### Requirement: Native status, version-control, and terminal mappings

The generated theme SHALL map Zed diagnostics, status concepts, version-control states, and integrated-terminal foreground, background, and ANSI colors from the corresponding core domains. Zed-only status concepts SHALL reuse the closest existing semantic meaning and SHALL be documented when no exact core concept exists.

#### Scenario: Zed status surfaces are inspected

- **WHEN** diagnostics, version-control decorations, and the integrated terminal are displayed
- **THEN** their colors preserve the corresponding approved core relationships
- **AND** all sixteen terminal ANSI colors resolve from the core terminal contract

### Requirement: Zed-native syntax capture mapping

The Zed adapter SHALL define a concise mapping from Zed Tree-sitter highlight captures to core syntax roles. It SHALL map comments, variables, parameters, properties, types, functions, constructors, enums, constants, numbers, strings, escapes, keywords, operators, tags, attributes, selectors, markup, and punctuation according to the approved visual intent rather than copying VS Code TextMate selectors or ordered compatibility rules.

#### Scenario: Zed grammar emits a supported capture

- **WHEN** an installed Zed grammar emits a mapped syntax capture
- **THEN** the capture resolves to its documented core syntax role
- **AND** the mapping has no dependency on VS Code TextMate or semantic-token identifiers

#### Scenario: Zed cannot express a VS Code distinction

- **WHEN** Zed exposes one shared capture for concepts that VS Code colors differently
- **THEN** the adapter uses the documented role that best preserves the overall visual intent
- **AND** the limitation is recorded for manual review rather than introducing speculative complexity

### Requirement: Shared fixture-backed syntax evidence

The Zed adapter SHALL reuse platform-neutral fixtures for TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown, JavaScript, SCSS, TOML, Vue, XML, and YAML. It SHALL maintain its own concept-to-role evidence for those fixtures and SHALL identify any fixture that requires an additional Zed grammar extension for review.

#### Scenario: Supported fixture concept is validated

- **WHEN** automated syntax evidence is evaluated
- **THEN** every required fixture marker exists and is associated with an expected core role
- **AND** fixture source content is shared rather than duplicated per adapter

#### Scenario: Fixture requires an external Zed grammar

- **WHEN** a primary fixture language is not available in the base Zed installation
- **THEN** the verification report identifies the required grammar extension and records whether visual inspection was completed

### Requirement: Single comment color and plain syntax styling

Every Zed comment capture SHALL resolve to `#7f848eff`. The generated Zed theme MUST NOT emit italic, oblique, or bold syntax styling. Zed's inability to express underline styling in theme schema version `0.2.0` SHALL be documented as an accepted platform limitation.

#### Scenario: Zed syntax styles are inspected

- **WHEN** generated syntax entries are validated
- **THEN** every comment capture uses `#7f848eff`
- **AND** no syntax entry adds italic, oblique, or bold styling

### Requirement: Deterministic schema-versioned artifact

The Zed theme JSON SHALL reference `https://zed.dev/schema/themes/v0.2.0.json`, SHALL be generated deterministically from TypeScript source, and SHALL be tracked in the repository. Automated checks SHALL reject a missing, stale, malformed, or unexpected generated theme file without fetching external theme data during generation or validation.

#### Scenario: Zed theme is generated repeatedly

- **WHEN** generation runs more than once without source changes
- **THEN** the tracked Zed theme JSON remains byte-identical
- **AND** the generated theme directory contains exactly the expected artifact

### Requirement: Local dev-extension installation

The Zed package SHALL be installable from its package directory as a local Zed dev extension and SHALL document installation, theme selection, verification, troubleshooting, and rollback for the repository's WSL workspace and installed Zed version. No repository command SHALL publish the extension to the Zed extension registry.

#### Scenario: Private Zed installation is reviewed

- **WHEN** the user installs the package as a dev extension and selects `One Dark Vivid Nights`
- **THEN** Zed loads the generated theme without runtime code or network access
- **AND** the user can roll back by selecting another theme and uninstalling the dev extension

### Requirement: Provenance and independent branding

The Zed package SHALL use the project MIT license, identify the theme as an independent work by `luisr-carrillo`, and preserve the existing Atom One Dark and Binaryify One Dark Pro attribution without implying endorsement or co-publication.

#### Scenario: Zed extension documentation is reviewed

- **WHEN** the Zed manifest, readme, license, and notices are inspected
- **THEN** the extension uses independent One Dark Vivid Nights branding
- **AND** upstream inspiration and required notices are present
