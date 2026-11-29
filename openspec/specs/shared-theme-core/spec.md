## Purpose

Define the private, platform-neutral One Dark Vivid Nights color and visual-role contract.

## Requirements

### Requirement: Private shared theme package

The workspace SHALL provide a private TypeScript package named `@one-dark-vivid-nights/core` as the canonical source of theme colors and visual roles. The package SHALL be consumable by workspace adapters without being published to npm or included as a runtime dependency of generated platform artifacts.

#### Scenario: Workspace adapter consumes core

- **WHEN** a platform adapter is built in the workspace
- **THEN** it can import the typed core contract through a declared workspace dependency
- **AND** the generated platform artifact has no runtime dependency on the core package

#### Scenario: Publication metadata is inspected

- **WHEN** the core package metadata is validated
- **THEN** the package is marked private

### Requirement: Canonical Vivid Nights surface system

The core SHALL keep the shared dark surface roles used by Zed and OpenCode: chrome `#080909`, canvas `#0e1013`, active `#16191d`, subtle boundary `#181b20`, elevated `#1d1f23`, selected `#23272e`, strong boundary `#30363f`, and focus boundary `#3e4452`. The core SHALL also own supplemental Zinc workbench roles used by VS Code, including a pure-black canvas and distinct shell, input, picker, and dialog surfaces. These roles SHALL NOT constitute a separate theme or change the shared syntax and ANSI colors. Adapters SHALL resolve colors from the core rather than duplicate color literals.

#### Scenario: Surface contract is validated

- **WHEN** the core surface contract is inspected
- **THEN** every required surface role resolves to its specified canonical color
- **AND** no required surface role is undefined

### Requirement: Canonical syntax relationships

The core SHALL define platform-neutral syntax roles using foreground `#abb2bf`, comment `#7f848e`, variable and property `#ef596f`, type `#e5c07b`, function and constructor `#61afef`, cyan operator and enum-member `#2bbac5`, constant and number `#d19a66`, string `#89ca78`, keyword `#d55fde`, and invalid syntax `#f44747`. The core MUST NOT define `#777e89` as a second comment role.

#### Scenario: Syntax palette is validated

- **WHEN** the syntax contract is inspected
- **THEN** each required syntax role resolves to the specified canonical color
- **AND** all comment concepts resolve to `#7f848e`

### Requirement: Shared non-syntax domains

The core SHALL define complete platform-neutral contracts for interaction states, diagnostics, version-control states, and the terminal foreground, background, selection, cursor, and sixteen ANSI colors. Syntax colors MUST NOT be reused for unrelated UI decoration solely for visual convenience.

#### Scenario: Platform requests a shared domain

- **WHEN** an adapter maps interaction, diagnostic, version-control, or terminal concepts
- **THEN** every required shared concept can be resolved from the core contract without importing another adapter

### Requirement: Platform-neutral and immutable contract

Core exports SHALL be deeply immutable and SHALL use conceptual names rather than platform identifiers. Core source MUST NOT contain VS Code workbench color IDs, TextMate scopes, semantic-token selectors, extension metadata, or generated platform documents.

#### Scenario: Core boundary is checked

- **WHEN** the core package is validated
- **THEN** mutation of exported nested data is rejected or cannot affect subsequent consumers
- **AND** prohibited platform-specific identifiers are absent

### Requirement: Valid portable color values

Every canonical color SHALL use normalized hexadecimal RGB or RGBA notation and SHALL pass format validation. Alpha-bearing interactions SHALL retain explicit opacity so adapters can serialize them for their target format.

#### Scenario: Invalid color enters the contract

- **WHEN** a malformed or unsupported color value is introduced
- **THEN** automated validation fails before platform artifacts are generated

### Requirement: Single color-only theme

The core SHALL represent exactly one dark theme named `One Dark Vivid Nights`. It MUST NOT define theme variants, bold directives, italic directives, runtime configuration, or platform behavior.

#### Scenario: Core exports are enumerated

- **WHEN** consumers inspect the core theme definitions
- **THEN** exactly one dark theme is available
- **AND** no bold or italic styling directive is present

### Requirement: Simple single-responsibility composition

The core implementation SHALL maintain one canonical definition for each palette value and semantic role, SHALL avoid duplicated sources of truth, and SHALL separate immutable theme data, semantic composition, and validation into focused modules or functions with one primary reason to change. Reuse MUST represent a concrete shared concept and MUST NOT introduce speculative frameworks, unnecessary classes, or generic abstractions for coincidentally similar values.

#### Scenario: Shared concept is used in multiple domains

- **WHEN** multiple semantic roles intentionally use the same canonical color or behavior
- **THEN** they reference one shared definition rather than duplicate the source value or logic

#### Scenario: Proposed abstraction has no concrete reuse

- **WHEN** an abstraction would add indirection without representing a shared concept or serving more than one concrete use
- **THEN** the implementation retains the simpler direct composition
