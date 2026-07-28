## Why

One Dark Vivid Nights needs a clean, maintainable source of visual truth that can eventually serve many tools without coupling the theme to any one platform. Establishing the shared contract and first VS Code package now allows the theme to be used and refined privately before any publication or additional adapters are attempted.

## What Changes

- Establish a private pnpm and TypeScript monorepo with explicit package boundaries.
- Introduce a private shared theme core containing the canonical One Dark Vivid Nights palette and platform-neutral visual roles.
- Introduce one static VS Code dark theme that consumes the core at build time and produces a deterministic, tracked theme artifact and locally installable VSIX.
- Reproduce the reviewed OneDark-Pro Night Flat / legacy Vivid Nights syntax behavior
  through a tracked symbolic compatibility matrix, resolving every foreground through
  the shared core palette and retaining the project's single-comment and plain-style
  constraints.
- Add fixture-backed primary support for JavaScript, SCSS, TOML, Vue, XML, and YAML;
  defer Go and Lua beyond this change.
- Preserve the project's Atom One Dark and One Dark Pro provenance through MIT licensing and attribution.
- Require implementation code to remain DRY, follow KISS, and apply SOLID principles where relevant, especially single-responsibility modules and functions, without introducing speculative abstraction.
- Require automated evidence and explicit human approval after each implementation phase; no later phase may begin before its gate is approved and recorded.
- Keep npm publication, marketplace publication, additional platform adapters, variants, runtime configuration, bold styling, and italic styling out of scope.

## Capabilities

### New Capabilities

- `shared-theme-core`: Defines the private, platform-neutral palette and semantic contracts for UI surfaces, syntax, interaction states, diagnostics, version control, and terminal colors.
- `vscode-theme`: Defines the single static VS Code theme, including workbench colors, terminal colors, TextMate rules, semantic-token behavior, generated output, and local VSIX packaging.
- `theme-verification`: Defines deterministic artifact validation, package inspection, visual review evidence, and mandatory human approval gates.

### Modified Capabilities

None.

## Impact

- Replaces the current single-package placeholder with a private workspace root and new core and VS Code packages.
- Adds TypeScript-based theme source, generation, validation, fixtures, documentation, licensing, and local packaging workflows.
- Produces tracked VS Code JSON and local VSIX artifacts, but does not publish them.
- Establishes contracts intended for future platform adapters without implementing those adapters in this change.
