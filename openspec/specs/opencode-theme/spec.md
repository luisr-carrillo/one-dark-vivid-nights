## Purpose

Provide a private, deterministic OpenCode TUI implementation of the One Dark Vivid Nights theme.

## Requirements

### Requirement: Single private OpenCode TUI theme package

The workspace SHALL provide a private `packages/opencode` package that generates exactly one fixed dark OpenCode TUI theme identified by the filename `one-dark-vivid-nights.json`. The package MUST NOT implement an OpenCode plugin, desktop or web theme, runtime command, agent, tool, provider, or publication capability.

#### Scenario: OpenCode package metadata and output are inspected

- **WHEN** package metadata and the generated output inventory are validated
- **THEN** they describe one private OpenCode TUI theme named `one-dark-vivid-nights`
- **AND** exactly `themes/one-dark-vivid-nights.json` is present as generated output
- **AND** no unrelated OpenCode capability is declared

### Requirement: Build-time use of the shared core

The OpenCode source SHALL resolve every authored color through `@one-dark-vivid-nights/core` and MUST NOT import another adapter, consume generated theme JSON as source, or maintain a parallel raw-color palette. The generated `defs` section SHALL contain only colors resolved from named core palette values or semantic roles, and theme entries SHALL reference those definitions.

#### Scenario: OpenCode theme is generated

- **WHEN** the OpenCode generation command runs
- **THEN** every raw color definition is traceable to the core theme or named core palette
- **AND** every theme color entry resolves through a generated definition
- **AND** no VS Code, Zed, or external generated theme is used as input

### Requirement: Complete stable OpenCode theme contract

The generated theme SHALL include `$schema`, `defs`, and `theme`, SHALL provide every one of the 50 stable OpenCode TUI color keys supported by OpenCode `1.18.9`, and SHALL use fixed `#RRGGBB` values or definition references rather than dark/light variants. The adapter MUST NOT depend on undocumented runtime-only keys or permissive loader behavior.

#### Scenario: Theme contract is validated

- **WHEN** the generated theme document is checked
- **THEN** all 50 interface, status, diff, Markdown, and syntax keys are present exactly once
- **AND** every structural and color value conforms to the public OpenCode theme schema subset used by the adapter
- **AND** unknown keys, unresolved references, circular references, malformed colors, and missing required keys are rejected

#### Scenario: OpenCode schema and runtime drift

- **WHEN** upstream OpenCode adds, removes, or changes a theme key or fallback
- **THEN** local compatibility checks fail or record the unsupported difference before the tracked artifact is approved
- **AND** the adapter contract is updated deliberately rather than accepting the permissive runtime loader implicitly

### Requirement: Native Vivid Nights TUI relationships

The generated theme SHALL map OpenCode primary, secondary, accent, status, text, background, panel, element, and border keys to the approved core visual relationships. The main canvas SHALL use the Vivid Nights canvas, panels SHALL use the darker chrome surface, selectable elements SHALL use an existing raised surface, and focus and status states SHALL remain distinguishable in a truecolor terminal.

#### Scenario: OpenCode TUI shell is reviewed

- **WHEN** `one-dark-vivid-nights` is selected in OpenCode on a truecolor terminal
- **THEN** conversation, navigation, dialogs, menus, panels, selections, focus, errors, warnings, success, and informational states preserve the approved hierarchy
- **AND** no TUI-specific color is added to core without demonstrated cross-adapter reuse

### Requirement: Native Markdown and syntax relationships

The generated theme SHALL map all OpenCode Markdown and syntax keys to corresponding core syntax or content roles. Markdown heading text SHALL be red, link text SHALL be blue, link destinations SHALL be purple, code SHALL be green, block quotes SHALL use the single comment color, and syntax comments, keywords, functions, variables, strings, numbers, types, operators, and punctuation SHALL preserve their approved core relationships.

#### Scenario: Markdown and highlighted code are displayed

- **WHEN** OpenCode renders representative headings, links, code, block quotes, emphasis, strong text, lists, images, code blocks, and highlighted source
- **THEN** each concept uses its documented core-backed OpenCode theme key
- **AND** Markdown link labels and destinations remain independently blue and purple
- **AND** all syntax comments use the approved `#7f848e` color

### Requirement: Native diff relationships

The generated theme SHALL map all OpenCode diff text, highlight, background, hunk, context, and line-number keys to existing core version-control, syntax, content, and surface roles. Ordinary additions and removals SHALL use core version-control states, emphasized additions and removals SHALL use vivid green and red syntax roles, and backgrounds SHALL use existing near-black surfaces without introducing adapter-only raw colors.

#### Scenario: OpenCode renders a diff

- **WHEN** added, removed, context, hunk-header, highlighted, and line-number diff regions are displayed
- **THEN** text and backgrounds remain distinguishable and readable
- **AND** every emitted diff color resolves from an existing core domain

### Requirement: Deterministic artifact and offline verification

The OpenCode theme JSON SHALL be generated deterministically from TypeScript source and tracked in the repository. Automated checks SHALL reject missing, stale, malformed, schema-incompatible, non-file, or unexpected generated outputs and SHALL verify metadata, exact key inventory, reference resolution, core color provenance, deterministic rendering, and artifact freshness without network access.

#### Scenario: OpenCode artifact is generated repeatedly

- **WHEN** generation runs more than once without source changes
- **THEN** `themes/one-dark-vivid-nights.json` remains byte-identical
- **AND** the generated theme directory contains exactly that file

#### Scenario: Generated artifact is invalid

- **WHEN** a generated theme is missing, stale, malformed, incomplete, contains an unsupported key, or has an unexpected sibling output
- **THEN** OpenCode package verification fails before installation approval

### Requirement: Global and project-local installation

The package SHALL document installation of the generated theme at both `~/.config/opencode/themes/one-dark-vivid-nights.json` and `.opencode/themes/one-dark-vivid-nights.json`, selection through a TUI configuration whose `theme` value is `one-dark-vivid-nights`, truecolor requirements, precedence, troubleshooting, update, and rollback. Installation SHALL remain an explicit private copy or staging action and MUST NOT publish a package or plugin.

#### Scenario: User installs the theme globally

- **WHEN** the generated artifact is copied to the global OpenCode theme directory and selected in `tui.json`
- **THEN** OpenCode discovers and loads it for user-wide TUI sessions
- **AND** rollback is possible by selecting another theme and removing the copied file

#### Scenario: User installs the theme for one project

- **WHEN** the generated artifact is copied to a project's `.opencode/themes` directory
- **THEN** OpenCode discovers the project-local theme according to its documented precedence
- **AND** the canonical generated artifact remains under `packages/opencode/themes`

### Requirement: Phased private visual verification

Implementation SHALL proceed through ordered package/interface, Markdown/syntax/diff, and hardening phases. Each phase SHALL complete automated checks, produce a verification report, stop for native OpenCode review, and receive explicit user approval before later implementation begins. No phase approval SHALL publish to npm, an OpenCode plugin registry, or another registry.

#### Scenario: OpenCode implementation phase completes

- **WHEN** a phase's implementation and automated checks are complete
- **THEN** its report provides concrete OpenCode installation and visual inspection steps
- **AND** later tasks remain blocked until the user explicitly approves the phase in conversation

#### Scenario: Final private verification is approved

- **WHEN** all OpenCode TUI surfaces, Markdown, syntax, diffs, installation paths, and rollback have been reviewed and approved
- **THEN** the package is complete for private use
- **AND** nothing has been published
