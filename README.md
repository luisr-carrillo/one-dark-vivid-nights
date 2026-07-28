# One Dark Vivid Nights

One Dark Vivid Nights is a single static dark theme with a platform-neutral color core
and generated VS Code and Zed adapters. It is private-use only in this repository: no
command publishes to npm, the VS Code Marketplace, or the Zed extension registry.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm generate
pnpm validate
pnpm package
pnpm verify:vsix
pnpm verify:zed
```

`pnpm check-generated` rejects missing, stale, malformed, or unexpected generated theme
files. `pnpm verify:zed` validates the Zed manifest, generated document, inventory, and
determinism without network access.
`pnpm verify:vsix` packages a temporary VSIX and inspects that exact archive against the
runtime allowlist.

## Local Installation

### VS Code

```sh
code --install-extension packages/vscode/one-dark-vivid-nights-0.1.0.vsix --force
```

Reload VS Code, then select **One Dark Vivid Nights** from the Color Theme picker. To
roll back, select another theme and run:

```sh
code --uninstall-extension luisr-carrillo.one-dark-vivid-nights
```

### Zed on Windows with WSL

Run `pnpm generate`, then stage `packages/zed` on the native Windows filesystem. Zed's
dev-extension installation creates a Windows junction and cannot use a `\\wsl.localhost\...`
source path directly.

1. Copy `extension.toml`, `LICENSE`, `NOTICE.md`, `README.md`, and `themes/` to:
   ```text
   C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed
   ```
2. In Zed, run `zed: install dev extension` and select that directory.
3. Select **One Dark Vivid Nights** from the theme selector.

To verify syntax, open the shared fixtures under `fixtures/syntax`. Enable
`colorize_brackets` in Zed settings for the five-level bracket cycle. If Zed cannot load
the extension, confirm that the staged `themes/one-dark-vivid-nights.json` was regenerated
and select another theme before reinstalling. Roll back by selecting another theme and
uninstalling the dev extension.

No installation or verification command publishes either adapter.

## Documentation

- [Architecture](docs/architecture.md)
- [Color semantics](docs/color-semantics.md)
- [Visual verification](docs/verification.md)
- [Engineering rules](docs/engineering.md)
- [Provenance](docs/provenance.md)
