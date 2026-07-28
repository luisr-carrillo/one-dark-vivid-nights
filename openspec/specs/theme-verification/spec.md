## Purpose

Define deterministic verification, local package inspection, and approval requirements for the theme.

## Requirements

### Requirement: Automated source and artifact validation

The workspace SHALL provide repeatable checks for TypeScript correctness, formatting and linting, color validity, core contract completeness, adapter-specific platform identifiers and metadata, native theme document shape, generated-file freshness, and exact generated output inventory. Adapter generation and validation MUST NOT require network access or consume external generated themes as source.

#### Scenario: Invalid source or output is introduced

- **WHEN** any required automated check detects an invalid, stale, missing, or unexpected value or file
- **THEN** verification fails with a non-zero result before local installation or packaging is approved

### Requirement: Exact VSIX inspection

Package verification SHALL create a VSIX at a unique temporary output path, inspect that exact archive without relying on a stale workspace artifact, and reject missing or unexpected runtime files.

#### Scenario: Package contents differ from the allowlist

- **WHEN** the inspected VSIX contains an unexpected source, test, dependency, or generated artifact, or omits a required runtime file
- **THEN** package verification fails

### Requirement: Representative token fixtures

The workspace SHALL maintain platform-neutral representative TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown, JavaScript, SCSS, TOML, Vue, XML, and YAML fixtures. Each editor adapter SHALL associate its supported fixture concepts with expected core visual roles using its native syntax vocabulary, and SHALL record grammar availability or platform limitations that prevent direct evidence.

#### Scenario: Required syntax concept lacks evidence

- **WHEN** a required supported-language concept has no fixture, expected role, or recorded inspection evidence
- **THEN** the syntax verification phase cannot receive approval

#### Scenario: Multiple adapters inspect one fixture

- **WHEN** more than one editor adapter validates the same source-language concept
- **THEN** they reuse the same fixture source while maintaining independent platform-specific mapping evidence

### Requirement: Mandatory phased delivery

Each material adapter change SHALL define an ordered set of implementation phases appropriate to its scope. Every phase MUST complete its automated checks, produce a verification report, stop for human review, and receive explicit user approval before implementation may proceed to a later phase.

#### Scenario: Adapter change defines delivery phases

- **WHEN** a change introduces or materially revises a platform adapter
- **THEN** its design and tasks identify the ordered phases and user-only approval gates
- **AND** each phase has concrete automated and manual completion evidence

#### Scenario: Phase work is complete

- **WHEN** an implementation phase has completed its code and automated checks
- **THEN** the implementer writes that phase's verification report and stops
- **AND** the next phase remains blocked until the user explicitly approves in conversation

#### Scenario: Phase validation fails

- **WHEN** an automated or manual validation step fails
- **THEN** the current phase remains open
- **AND** later-phase implementation MUST NOT begin

### Requirement: Durable human approval evidence

Each phase verification report SHALL identify the reviewed scope, changed files, automated commands and results, manual checklist, outstanding risks, user approval statement, and approval date. Only the user may supply the approval; the implementer MUST NOT self-approve, infer approval from silence, or batch approvals.

#### Scenario: User approves a phase

- **WHEN** the user explicitly approves the phase in conversation
- **THEN** the implementer records the approval and date in the corresponding report
- **AND** marks the human-gate task complete before starting the next phase

### Requirement: Manual visual verification

Each adapter's workbench review SHALL cover its relevant primary surfaces, active and inactive navigation, focus, selection, menus, command interfaces, widgets, diagnostics, version-control decorations, and integrated terminal. Syntax review SHALL inspect representative fixtures using the adapter's native syntax inspection facilities and SHALL record accepted differences from other platforms.

#### Scenario: Human reviewer performs a phase checklist

- **WHEN** a visual verification gate is reached
- **THEN** the report provides concrete native installation and inspection steps
- **AND** records the review result, platform differences, and accepted limitations

### Requirement: Engineering quality review

Every phase verification report SHALL assess compliance with DRY, KISS, and applicable SOLID principles. The assessment SHALL identify duplicated sources of truth, unnecessary abstraction or indirection, mixed module or function responsibilities, and dependency-direction violations, and SHALL resolve discovered issues before that phase can be approved.

#### Scenario: Quality review finds avoidable complexity

- **WHEN** phase review identifies duplicated logic, speculative abstraction, or a component with unrelated responsibilities
- **THEN** the current phase remains open until the implementation is simplified or the user explicitly accepts a documented trade-off

#### Scenario: Similar code represents different concepts

- **WHEN** similar-looking code belongs to independently changing platform concepts
- **THEN** the review does not require deduplication solely to reduce line count

### Requirement: Publication is prohibited during this change

Automated and manual workflows for private-use adapter changes SHALL support local packaging or installation but MUST NOT publish to npm, the VS Code Marketplace, the Zed extension registry, or any other registry unless publication is explicitly authorized by a separate change.

#### Scenario: Final verification completes

- **WHEN** all phases defined by a private-use adapter change receive approval
- **THEN** the project is locally usable and publication-ready in structure where applicable
- **AND** no package or extension has been published
