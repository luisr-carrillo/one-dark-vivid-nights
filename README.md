# One Dark Vivid Nights

One Dark Vivid Nights is a single static dark theme with a platform-neutral color core
and a generated VS Code extension. It is private-use only in this repository: no command
publishes to npm or the VS Code Marketplace.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm generate
pnpm validate
pnpm package
pnpm verify:vsix
```

`pnpm check-generated` rejects a missing, stale, or unexpected generated theme file.
`pnpm verify:vsix` packages a temporary VSIX and inspects that exact archive against the
runtime allowlist.

## Local Installation

```sh
code --install-extension packages/vscode/one-dark-vivid-nights-0.1.0.vsix --force
```

Reload VS Code, then select **One Dark Vivid Nights** from the Color Theme picker. To
roll back, select another theme and run:

```sh
code --uninstall-extension luisr-carrillo.one-dark-vivid-nights
```

## Documentation

- [Architecture](docs/architecture.md)
- [Color semantics](docs/color-semantics.md)
- [Visual verification](docs/verification.md)
- [Engineering rules](docs/engineering.md)
- [Provenance](docs/provenance.md)
