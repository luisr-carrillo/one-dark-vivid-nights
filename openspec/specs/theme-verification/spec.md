## Purpose

Define deterministic verification, local package inspection, and approval requirements for the theme.

## Requirements

### Requirement: Automated source and artifact validation

The workspace SHALL provide repeatable checks for TypeScript correctness, formatting and linting, color validity, core contract completeness, supported VS Code color IDs, theme document shape, generated-file freshness, and exact generated output inventory.

#### Scenario: Invalid source or output is introduced

- **WHEN** any required automated check detects an invalid, stale, missing, or unexpected value or file
- **THEN** verification fails with a non-zero result before packaging is approved

### Requirement: Exact VSIX inspection

Package verification SHALL create a VSIX at a unique temporary output path, inspect that exact archive without relying on a stale workspace artifact, and reject missing or unexpected runtime files.

#### Scenario: Package contents differ from the allowlist

- **WHEN** the inspected VSIX contains an unexpected source, test, dependency, or generated artifact, or omits a required runtime file
- **THEN** package verification fails

### Requirement: Representative token fixtures

The workspace SHALL include representative TypeScript, TSX, JSON, JSONC, HTML, CSS, and Markdown fixtures. Fixtures SHALL exercise syntax concepts needed to compare TextMate and semantic-token rendering, and validation SHALL associate representative fixture concepts with expected visual roles.

#### Scenario: Required syntax concept lacks evidence

- **WHEN** a required supported-language concept has no fixture or recorded inspection evidence
- **THEN** the syntax verification phase cannot receive approval

### Requirement: Mandatory phased delivery

Implementation SHALL proceed through four ordered phases: workspace and core, VS Code workbench, syntax behavior, and hardening. Each phase MUST complete its automated checks, produce a verification report, stop for human review, and receive explicit user approval before the next phase begins.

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

Workbench review SHALL cover primary surfaces, active and inactive tabs, focus, selection, menus, command palette, widgets, diagnostics, version-control decorations, and integrated terminal. Syntax review SHALL inspect representative fixtures before and after semantic-token activation using VS Code's token and scope inspection.

#### Scenario: Human reviewer performs a phase checklist

- **WHEN** a visual verification gate is reached
- **THEN** the report provides concrete installation and inspection steps
- **AND** records the review result and any accepted limitations

### Requirement: Engineering quality review

Every phase verification report SHALL assess compliance with DRY, KISS, and applicable SOLID principles. The assessment SHALL identify duplicated sources of truth, unnecessary abstraction or indirection, mixed module or function responsibilities, and dependency-direction violations, and SHALL resolve discovered issues before that phase can be approved.

#### Scenario: Quality review finds avoidable complexity

- **WHEN** phase review identifies duplicated logic, speculative abstraction, or a component with unrelated responsibilities
- **THEN** the current phase remains open until the implementation is simplified or the user explicitly accepts a documented trade-off

#### Scenario: Similar code represents different concepts

- **WHEN** similar-looking code belongs to independently changing platform concepts
- **THEN** the review does not require deduplication solely to reduce line count

### Requirement: Publication is prohibited during this change

Automated and manual workflows SHALL support local packaging and installation but MUST NOT publish to npm, the VS Code Marketplace, or any other registry as part of this change.

#### Scenario: Final verification completes

- **WHEN** all four phases receive approval
- **THEN** the project is locally usable and publication-ready in structure
- **AND** no package or extension has been published
