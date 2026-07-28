# Architecture

The repository has one dependency direction:

```text
packages/core -> packages/vscode source -> generated theme JSON -> VSIX
```

`@one-dark-vivid-nights/core` is private, immutable, platform-neutral, and has no adapter
or VS Code identifiers. It owns canonical colors and semantic domains.

`packages/vscode` is the only adapter. It consumes core roles, maps them to workbench,
TextMate, and semantic-token selectors, and renders one deterministic JSON theme file.
The generated JSON is tracked for review but is never source input.

`fixtures/syntax` and the concept matrix provide syntax evidence. Fixture support is
primary for TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown, JavaScript, SCSS, TOML,
Vue, XML, and YAML. Go and Lua remain deferred without dedicated fixture coverage.

## Boundaries

- Core does not import adapters.
- Adapters do not duplicate raw brand color literals.
- Generation validates core before writing the artifact.
- `pnpm check-generated` permits exactly one file in the generated theme directory.
- `pnpm verify:vsix` permits only manifest-derived runtime files in its temporary VSIX.
