## Purpose

Define the static VS Code implementation of One Dark Vivid Nights.

## Requirements

### Requirement: Single static VS Code theme extension

The VS Code package SHALL contribute exactly one dark color theme named `One Dark Vivid Nights`. The extension MUST NOT declare activation code, commands, runtime settings, variant selection, Markdown preview styling, or compatibility settings for another theme.

#### Scenario: Extension manifest is inspected

- **WHEN** the VS Code extension manifest is validated
- **THEN** it contributes exactly one `vs-dark` theme
- **AND** it has no runtime entry point, activation event, command, or theme configuration setting

### Requirement: Build-time use of shared core

The VS Code source SHALL map values imported from `@one-dark-vivid-nights/core` to VS Code-specific workbench IDs, terminal IDs, TextMate scopes, and semantic-token selectors. It MUST NOT consume generated JSON as source and MUST NOT maintain a parallel palette.

#### Scenario: VS Code theme is generated

- **WHEN** the VS Code generation command runs
- **THEN** it resolves every emitted color through the shared core contract
- **AND** it writes a complete native VS Code theme document

### Requirement: Vivid Nights workbench behavior

The generated theme SHALL apply the approved Zinc workbench hierarchy and use `#000000` for the editor and integrated terminal. Generic focus SHALL use `#8c8c96`, the active-tab background SHALL use `#101013` with an invisible top border and `#74747e` bottom indicator, the editor cursor SHALL use `#528bff`, and editor selection SHALL use `#1c1f2ab8` without replacing syntax foregrounds. A bracket-match foreground MUST NOT be emitted so bracket-pair colors remain visible at the cursor.

#### Scenario: Workbench theme is loaded

- **WHEN** the generated theme is selected in VS Code
- **THEN** primary workbench surfaces and interaction states use the approved core roles
- **AND** the active tab is distinct from inactive tabs through the approved active surface and bottom indicator

### Requirement: Reviewed syntax compatibility behavior

The VS Code package SHALL reproduce the reviewed Night Flat / legacy Vivid Nights syntax behavior through a tracked ordered symbolic selector matrix. Every foreground SHALL resolve through core, the legacy second comment shade SHALL normalize to `#7f848e`, and external theme JSON MUST NOT be consumed during build or generation.

#### Scenario: Supported fixture is rendered

- **WHEN** a supported language fixture is opened with semantic highlighting unavailable
- **THEN** TextMate rules render its representative concepts using the reviewed syntax compatibility relationships

#### Scenario: Unlisted language uses common scopes

- **WHEN** a language grammar emits common TextMate scopes covered by the generic baseline
- **THEN** those scopes receive the corresponding reviewed Vivid Nights syntax roles

### Requirement: TextMate and semantic-token alignment

Semantic highlighting SHALL be enabled. Semantic-token selectors SHALL preserve the same conceptual color relationships as TextMate rules for TypeScript and TSX, including variables, readonly declarations, properties, parameters, functions, methods, classes, interfaces, types, enum members, and decorators.

#### Scenario: TypeScript language service becomes ready

- **WHEN** a TypeScript or TSX fixture transitions from TextMate-only rendering to semantic-token rendering
- **THEN** representative symbols retain their intended Vivid Nights semantic relationship
- **AND** no symbol changes to an unrelated palette role solely because semantic tokens became available

### Requirement: Primary language syntax coverage

The VS Code package SHALL provide fixture-backed TextMate coverage for JavaScript, SCSS, TOML, Vue, XML, and YAML in addition to TypeScript, TSX, JSON, JSONC, HTML, CSS, and Markdown. Go and Lua MAY use generic compatibility behavior but are not required to have dedicated coverage in this change.

#### Scenario: Primary language fixture is inspected

- **WHEN** a primary language fixture is opened with semantic highlighting unavailable
- **THEN** its comments, strings, constants, properties, tags or selectors, and language directives receive the expected reviewed core roles

### Requirement: Single comment color and plain font styling

All VS Code comment mappings SHALL use `#7f848e`. The generated theme MUST NOT add bold or italic styling. Underline SHALL be permitted only where the source language semantically represents a link or underlined markup, not as decorative code styling.

#### Scenario: Theme styling is inspected

- **WHEN** TextMate and semantic-token rules are validated
- **THEN** every comment foreground is `#7f848e`
- **AND** no rule adds bold or italic styling

### Requirement: Deterministic tracked theme artifact

The VS Code theme JSON SHALL be generated deterministically from TypeScript source and tracked in the repository. Repeated generation from unchanged source SHALL produce byte-identical output, and manual edits to generated output SHALL be detectable.

#### Scenario: Theme is generated twice

- **WHEN** generation runs twice without source changes
- **THEN** the generated theme JSON is byte-identical across runs

### Requirement: Locally installable package

The workspace SHALL package the extension as a VSIX suitable for local installation without publishing it. The VSIX SHALL contain only files required to identify, document, license, and render the static theme.

#### Scenario: VSIX is packaged

- **WHEN** the local packaging command completes
- **THEN** the resulting VSIX can be installed and selected in VS Code
- **AND** it contains no core source, generator source, tests, fixtures, or runtime dependencies

### Requirement: Provenance and independent branding

The VS Code package SHALL identify the product as `One Dark Vivid Nights`, use the project MIT license, and preserve appropriate Atom One Dark and Binaryify One Dark Pro attribution. Shipped product metadata MUST NOT imply endorsement or co-publication by the referenced projects.

#### Scenario: Package documentation is reviewed

- **WHEN** the manifest, license, readme, and notices are inspected
- **THEN** the product uses independent branding
- **AND** upstream inspiration and required notices are present
