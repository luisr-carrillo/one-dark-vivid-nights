## Why

One Dark Vivid Nights now has editor adapters for VS Code and Zed, but OpenCode still uses an unrelated built-in TUI theme. A private OpenCode adapter will extend the same core-owned visual language to conversations, Markdown, syntax, diffs, and terminal UI surfaces without introducing a parallel palette.

## What Changes

- Add a private `packages/opencode` workspace package that generates one fixed dark OpenCode TUI theme named `one-dark-vivid-nights`.
- Map all 50 stable OpenCode TUI theme keys to existing core semantic roles through a readable `defs` palette, including interface, status, diff, Markdown, and syntax domains.
- Generate and track exactly one deterministic `themes/one-dark-vivid-nights.json` artifact compatible with the public OpenCode theme schema and the installed OpenCode `1.18.9` runtime.
- Add strict local contracts and offline validation to compensate for drift between OpenCode's public schema, runtime types, and permissive loader.
- Integrate generation, freshness checking, typechecking, tests, linting, formatting, and `verify:opencode` into root workflows without changing VS Code or Zed artifacts.
- Document global installation under `~/.config/opencode/themes`, project installation under `.opencode/themes`, `tui.json` selection, truecolor requirements, troubleshooting, visual verification, and rollback.
- Deliver the adapter through phased automated and private visual approval gates; no package or theme publication is included.

## Capabilities

### New Capabilities

- `opencode-theme`: Private generation, validation, installation, and visual behavior of the One Dark Vivid Nights OpenCode TUI theme.

### Modified Capabilities

None. Existing core and verification requirements already define platform-neutral adapter boundaries and phased private verification.

## Impact

- Adds `packages/opencode` as a sibling consumer of `@one-dark-vivid-nights/core`.
- Adds one generated OpenCode theme JSON artifact and package-specific tests and documentation.
- Extends root workspace scripts and architecture documentation for a third adapter.
- Uses no runtime package dependency, OpenCode plugin, external generated theme, network-dependent generation, or publication workflow.
