# Architecture

The repository has one dependency direction:

```text
                  +-> packages/vscode source -> generated theme JSON -> VSIX
packages/core ---+
                  +-> packages/zed source -> generated theme JSON -> local dev extension
                  +-> packages/opencode source -> generated TUI theme JSON -> private file copy
```

`@one-dark-vivid-nights/core` is private, immutable, platform-neutral, and has no adapter
identifiers. It owns the single theme definition and supplemental Zinc workbench roles.
Zed and OpenCode keep the shared theme's existing surfaces; VS Code uses the Zinc roles
for its UI and the shared syntax, diagnostics, Git, and ANSI colors.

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

`fixtures/syntax` and the concept matrix provide syntax evidence. Fixture support is
primary for TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown, JavaScript, SCSS, TOML,
Vue, XML, and YAML. Go and Lua remain deferred without dedicated fixture coverage.

## Boundaries

- Core does not import adapters.
- Adapters do not import one another or duplicate raw brand color literals.
- Generation validates core before writing each artifact.
- `pnpm check-generated` validates all three generated theme directories; Zed and OpenCode
  each permit exactly `themes/one-dark-vivid-nights.json`.
- `pnpm verify:vsix` permits only manifest-derived runtime files in its temporary VSIX.
- `pnpm verify:zed` validates Zed metadata, document shape, output inventory, and
  deterministic rendering without network access.
- `pnpm verify:opencode` validates OpenCode metadata, complete 50-key document, core color
  provenance, references, output inventory, freshness, and deterministic rendering without
  network access.
