## Context

The repository currently contains only an ESM root package placeholder, pnpm 11 selection, and OpenSpec configuration. The goal is a long-lived monorepo for one personal dark theme that can eventually target editors, terminals, browsers, and other tools. Only the VS Code target is part of this change.

The visual direction is established: near-black Vivid Nights surfaces, the vivid One Dark Pro syntax palette, one comment color, and no bold or italic overlays. Atom One Dark and Binaryify One Dark Pro are references and provenance sources, not runtime or build dependencies. The previous project at `one-dark-vivid-nights-OLD` is not an architecture, tooling, or runtime input. By explicit phase 3 user direction, its reviewed generated syntax behavior is the one exception: selector order is vendored symbolically to preserve installed visual compatibility while all colors continue to resolve through the new core.

The first implementation must remain private and locally installable while being structurally ready for later publication. Every implementation phase requires automated evidence plus explicit human approval before later work is allowed.

## Goals / Non-Goals

**Goals:**

- Establish a minimal pnpm and TypeScript workspace with clear one-way package dependencies.
- Make core the canonical source of platform-neutral visual intent.
- Generate one static, deterministic VS Code theme from authored TypeScript source.
- Reproduce the reviewed Night Flat / legacy Vivid syntax behavior across supported
  grammars through a symbolic compatibility matrix.
- Make TextMate fallback and semantic-token rendering visually coherent.
- Support local VSIX installation and prolonged private use.
- Validate source, generated output, package contents, and representative visual behavior.
- Keep implementation code DRY and simple, with focused modules and functions that have one reason to change.
- Enforce four durable human approval gates during implementation.
- Preserve MIT licensing and accurate upstream attribution.

**Non-Goals:**

- Publishing core to npm or publishing the extension to a marketplace.
- Implementing Zed, JetBrains, Ghostty, WezTerm, Windows Terminal, browser, or other adapters.
- Providing theme variants, runtime commands, runtime settings, activation code, or Markdown preview CSS.
- Guaranteeing behavior for grammars unavailable in the selected VS Code version.
- Adding bold or italic presentation modes.
- Reusing the previous repository's implementation or treating generated platform JSON as source.

## Decisions

### 1. Use a minimal private pnpm workspace

The root remains private and coordinates packages with pnpm workspaces. The initial structure is:

```text
packages/
  core/
  vscode/
fixtures/
  vscode/
docs/
```

`@one-dark-vivid-nights/core` is private. The VS Code package declares it as a workspace development dependency because core is needed only while generating the static artifact. Root scripts invoke package scripts through pnpm; no Nx or Turborepo layer is introduced.

Alternative considered: keep all source in one root package. Rejected because it would erase the adapter boundary the monorepo is intended to establish.

Alternative considered: publish core to npm. Rejected because all current consumers live in the same workspace and a public package would add release and compatibility obligations without a consumer need.

### 2. Separate palette, semantic intent, and platform mappings

The data flow is one-way:

```text
canonical palette
       |
       v
shared semantic domains
       |
       v
VS Code mappings
       |
       v
native theme JSON
```

Core owns immutable colors and conceptual domains for surfaces, content, interaction states, syntax, diagnostics, version control, and terminal colors. VS Code owns workbench IDs, TextMate scopes, semantic-token selectors, manifest metadata, and generation. Core never imports an adapter, and adapters never import each other.

Platform-specific concepts may map directly to an existing core semantic role or, when no universal concept exists, to a named core palette value. Raw brand color literals are not duplicated in adapters.

Alternative considered: model core as a comprehensive list of VS Code colors and translate that list into future formats. Rejected because browser, terminal, and editor platforms do not share VS Code's vocabulary.

### 3. Keep one explicit theme definition

Core exports one theme definition named `One Dark Vivid Nights` with dark appearance. It does not use variant arrays, inheritance, factories, user overrides, or configuration merging. The contract may be organized into reusable domain modules, but singularity remains explicit.

The approved key colors include:

| Domain | Role | Color |
| --- | --- | --- |
| Surface | Chrome | `#080909` |
| Surface | Canvas | `#0e1013` |
| Surface | Active | `#16191d` |
| Boundary | Subtle | `#181b20` |
| Surface | Elevated | `#1d1f23` |
| Surface | Selected | `#23272e` |
| Boundary | Strong | `#30363f` |
| Boundary | Focus | `#3e4452` |
| Syntax | Foreground | `#abb2bf` |
| Syntax | Comment | `#7f848e` |
| Syntax | Variable/property | `#ef596f` |
| Syntax | Type | `#e5c07b` |
| Syntax | Function/constructor | `#61afef` |
| Syntax | Cyan operator/enum | `#2bbac5` |
| Syntax | Constant/number | `#d19a66` |
| Syntax | String | `#89ca78` |
| Syntax | Keyword | `#d55fde` |
| Syntax | Invalid | `#f44747` |

The complete interaction, diagnostic, version-control, and ANSI palettes are captured during phase 1 from the approved visual references and reviewed at that phase's gate. Alpha colors use normalized `#RRGGBBAA` values in core.

### 4. Use typed immutable data rather than a token framework

Core uses small TypeScript data structures with readonly types and runtime immutability for nested exports. Color validation is local and deterministic. No Style Dictionary, DTCG transformer, or general token-resolution framework is introduced.

Alternative considered: use JSON design tokens and Style Dictionary. Rejected for the initial two-package workspace because TypeScript already provides composition and type checking, while a general transformation pipeline would add more abstraction than current targets require. This can be revisited when non-JavaScript platform outputs demonstrate a concrete need.

### 5. Apply DRY, KISS, and single responsibility pragmatically

The implementation uses one canonical definition for each palette value, semantic role, validation rule, and generated artifact. Repeated behavior is extracted only when it represents the same concept and has a concrete second use. Coincidental similarity is allowed to remain local rather than being hidden behind a premature generic abstraction.

Modules and functions have one clear responsibility and one primary reason to change. Expected boundaries include core palette data, semantic role composition, color validation, VS Code workbench mappings, ordered TextMate mappings, semantic-token mappings, deterministic rendering, and package inspection. Validation and file-system side effects remain outside immutable theme data.

KISS takes precedence when principles appear to conflict: use plain data and small functions, avoid unnecessary classes, factories, dependency injection, plugin systems, or wrapper layers, and prefer deletion or direct composition over abstraction that does not reduce real duplication. SOLID is applied where relevant to this data-oriented TypeScript project, with particular emphasis on single responsibility and dependency direction rather than class-oriented ceremony.

Each phase report includes an engineering-quality review that identifies duplicated sources of truth, unnecessary indirection, mixed responsibilities, and opportunities to simplify before approval.

Alternative considered: enforce DRY by centralizing every similar-looking value or operation. Rejected because aggressive deduplication can couple unrelated platform concepts and make future changes harder.

Alternative considered: model each domain with classes and interfaces to demonstrate SOLID. Rejected because immutable data and focused functions express the current problem more simply.

### 6. Generate a static VS Code artifact at build time

VS Code cannot import core values from static theme JSON, so the adapter authors three structures in TypeScript:

- A workbench and integrated-terminal color map.
- An ordered TextMate rule array.
- A semantic-token color map with semantic highlighting enabled.

A deterministic generator combines these structures into one formatted JSON document under the VS Code package's theme directory. The JSON is tracked, never edited manually, and checked against in-memory generation. The extension has no runtime entry point or activation behavior.

Alternative considered: omit generated JSON from version control and create it only during packaging. Rejected because tracked output supports direct extension development, visible reviews, and stale-output detection.

### 7. Preserve reviewed Night Flat / Vivid syntax behavior symbolically

Phase 3 visual review demonstrated that a compact concept-only selector set did not
match the expected syntax across file types. By explicit user direction, the reviewed
legacy Vivid generated artifact supplies the ordered selector behavior, and OneDark-Pro
Night Flat supplies the reference relationship. The adapter vendors this as a symbolic
matrix whose foregrounds resolve through core roles; it does not consume external theme
JSON at build time.

```text
reviewed ordered selector matrix
          |
          v
narrow reviewed semantic overrides
          |
          v
manual token/scope inspection
```

Selector order is retained because TextMate precedence is behavioral. Raw legacy colors
are replaced with core role references. The old secondary comment shade is normalized
to `#7f848e`; bold and italic remain prohibited; the one semantic markup underline is
retained. A stable fingerprint protects exact rule order and role assignment.

The primary support list additionally includes JavaScript, SCSS, TOML, Vue, XML, and
YAML. Focused refinements append after the reviewed matrix and are backed by fixtures.
YAML selectors are verified against the installed Red Hat grammar; Vue and XML selectors
use the standard VS Code extension grammar names and require scope inspection at review.
Go and Lua remain deferred.

All comments resolve to `#7f848e`. No rule adds bold or italic. Underline is allowed only for semantically underlined markup or links. Semantic mappings must preserve conceptual relationships when the TypeScript language service begins supplying tokens.

Alternative considered: retain the compact independently authored selector set. Rejected
after installed visual review showed broad mismatches across supported file types.

### 8. Keep workbench focus neutral and distinct

The first implementation follows One Dark Pro's general interaction strategy rather than using syntax accents throughout the interface:

- Generic focus boundary: `#3e4452`.
- Active-tab background: `#16191d`; the top border matches that background and the
  bottom border uses the shared white active indicator `#d7dae0`.
- Editor cursor: `#528bff`.
- Editor selection: `#67769660`.

The active tab uses the approved active surface with only a thin bottom indicator. The
human workbench gate confirms that the tonal distinction and bottom indicator remain
clear against the Vivid Nights canvas; adjustments are allowed within phase 2 before
approval.

### 9. Validate deterministic output and the exact package

Validation covers TypeScript, formatting, linting, color formats, required core roles, absence of platform keys in core, supported VS Code color IDs, theme document shape, generated file contents, and exact output-directory inventory.

VSIX packaging writes to a unique temporary path. Tests inspect that exact archive through a cross-platform JavaScript ZIP reader and compare it with an explicit runtime-file allowlist. No test may select an archive by a hard-coded versioned filename or depend on a pre-existing workspace VSIX.

The project uses TypeScript compilation, a TypeScript-capable test runner, conventional formatting and linting, `@vscode/vsce` for packaging, and pnpm scripts for orchestration. Exact tool versions are pinned in the lockfile during phase 1; no global tooling other than the selected Node and pnpm versions is required.

### 10. Make human approval a hard implementation dependency

Implementation is divided into four phases:

1. Workspace and core.
2. VS Code workbench.
3. Syntax behavior.
4. Hardening and final local installation.

Each phase ends with a user-only gate task. Before stopping, the implementer creates `verification/phase-N.md` under this change root with scope, changed files, automated command results, manual instructions, risks, and an unapproved status. The user performs the checklist and explicitly approves in conversation. On the resumed session, the implementer records the approval text and date, marks the gate complete, and only then starts the next phase.

The implementer cannot infer approval, self-approve, skip a gate, work ahead, or batch phases. A failed manual check keeps the current phase open and requires remediation plus updated evidence. `/opsx-apply` is therefore expected to stop and resume at least once per phase.

### 11. Preserve provenance without coupling

The project uses MIT licensing and records inspiration from Atom One Dark and Binaryify One Dark Pro, including required notices for any substantially adapted material. Documentation states that the project is independent and not endorsed by those projects. One Dark Pro is not a package dependency, and upstream source or theme files are not fetched during deterministic builds.

## Risks / Trade-offs

- **Subtle dark surfaces can collapse on some displays** -> Review active, elevated, selected, border, and focus states in the phase 2 visual gate and adjust before approval.
- **The initial active-tab border may be too bright** -> Treat `#b4b4b4` as a reviewed starting value, not an immutable publication promise.
- **TextMate and semantic tokens can disagree** -> Maintain an explicit concept matrix and inspect fixtures before and after TypeScript semantic tokens become active.
- **Independent reconstruction initially covers fewer languages than One Dark Pro** -> Require a strong generic baseline and add language-specific rules only from observed use.
- **VS Code color IDs evolve** -> Record a minimum supported VS Code version and validate emitted IDs against a versioned registry compatible with that floor.
- **Tracked generated output creates review churn** -> Keep output deterministic and fail checks when generated files are stale or unexpected.
- **Manual gates slow implementation** -> Accept the cost because this theme is preference-driven and visual approval cannot be delegated to automated checks.
- **Attribution can become inaccurate if provenance is vague** -> Record concrete references and retain notices without claiming a nonexistent reproducible upstream artifact.

## Migration Plan

This is a greenfield repository change rather than a migration of the old implementation.

1. Establish and approve the workspace and core contract.
2. Add and approve the static VS Code workbench theme.
3. Add and approve independently authored syntax behavior.
4. Harden generation and packaging, perform a fresh local VSIX installation, and grant final approval.

Rollback during development consists of reverting the current phase's unapproved changes. Local runtime rollback consists of selecting another VS Code theme and uninstalling the local VSIX. No registry or persisted-data migration exists.

## Open Questions

- Confirm the eventual VS Code Marketplace publisher identifier before publication work; it does not block local packaging.
- Select and record the minimum supported VS Code version in phase 2 before validating workbench color IDs.
- Decide whether marketplace artwork and screenshots belong to a later publication change; they are not required for private stabilization.
