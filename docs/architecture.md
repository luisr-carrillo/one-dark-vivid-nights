# Architecture

The repository has one dependency direction:

```text
                  +-> packages/vscode source -> generated theme JSON -> VSIX
packages/core ---+
                  +-> packages/zed source -> generated theme JSON -> local dev extension
                  +-> packages/opencode source -> generated TUI theme JSON -> private file copy
                  +-> packages/orca source -> generated app and terminal themes -> local plugin
```

`@one-dark-vivid-nights/core` is private, immutable, platform-neutral, and has no adapter
identifiers. It owns the single theme definition and supplemental Zinc workbench roles.
VS Code, Zed, and Orca use the Zinc roles for their interface surfaces alongside the shared
syntax, diagnostics, Git, and ANSI colors. OpenCode keeps its existing TUI surfaces.

`@one-dark-vivid-nights/textmate` holds the shared ordered TextMate rules used by VS Code
and Orca. It depends on core and is independent of the platform adapters.

`packages/vscode` consumes core roles, maps them to workbench, TextMate, and semantic-token
selectors, and renders one deterministic `themes/one-dark-vivid-nights-color-theme.json`
file. It alone produces a local VSIX.

`packages/zed` independently consumes core roles, maps them to Zed UI keys and Tree-sitter
captures, and renders one deterministic schema `0.2.0` theme-family JSON file. It is a
theme-only dev extension: no Rust, WASM, language support, commands, settings, or registry
publication behavior is present. Zed never imports the VS Code adapter, and neither
generated JSON artifact is source input.

`packages/opencode` independently consumes core roles and deterministically generates one
fixed dark OpenCode `1.18.9` TUI JSON document. Its strict offline contract requires the
stable 50-key public-schema/runtime intersection, core-provenance definitions, definition
reference resolution, and exactly one generated output. It is neither a desktop/web theme
nor a plugin, runtime integration, or publication package. It never imports VS Code or Zed
and no generated artifact is source input.

`packages/orca` consumes core and the shared TextMate rules to generate a data-only
Orca plugin. Its app theme covers the public Orca 1.4.281 color inventory and its
terminal theme contains the complete ANSI palette. It compacts syntax selectors according
to Orca's matching rules and enforces the 16 KiB app-theme limit. The plugin supplies
a TOML TextMate grammar for files Orca otherwise opens with its INI tokenizer.

`fixtures/syntax` and the concept matrix provide syntax evidence. Fixture support is
primary for TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown, JavaScript, SCSS, TOML,
Vue, XML, and YAML. Go and Lua remain deferred without dedicated fixture coverage.

## Boundaries

- Core does not import adapters.
- Adapters do not import one another or duplicate raw brand color literals.
- Generation validates core before writing each artifact.
- `pnpm check-generated` validates the generated artifacts for every adapter.
- `pnpm verify:vsix` permits only manifest-derived runtime files in its temporary VSIX.
- `pnpm verify:zed` validates Zed metadata, document shape, output inventory, and
  deterministic rendering without network access.
- `pnpm verify:opencode` validates OpenCode metadata, complete 50-key document, core color
  provenance, references, output inventory, freshness, and deterministic rendering without
  network access.
- `pnpm verify:orca` validates the plugin metadata, token inventory, ANSI palette, contrast,
  output inventory, freshness, and deterministic rendering without network access.
