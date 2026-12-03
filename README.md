# One Dark Vivid Nights

One Dark Vivid Nights is a static dark theme with a platform-neutral color core
and generated VS Code, Zed, OpenCode TUI, and Orca ADE adapters. In VS Code, it uses pure black
for the editor and terminal, Zinc workbench surfaces, and Vivid syntax colors.
The project is private-use only in this
repository: no command publishes to npm, the VS Code Marketplace, the Zed extension
registry, or an OpenCode registry.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm generate
pnpm validate
pnpm package
pnpm verify:vsix
pnpm verify:zed
pnpm verify:opencode
pnpm verify:orca
```

`pnpm check-generated` rejects missing, stale, malformed, or unexpected generated theme
files. `pnpm verify:zed` validates the Zed manifest, generated document, inventory, and
determinism without network access. `pnpm verify:opencode` performs the corresponding
offline metadata, 50-key document, core-provenance, artifact, and determinism checks for
the OpenCode 1.18.9 TUI theme.
`pnpm verify:orca` checks the local Orca plugin, color inventory, contrast, and generated
artifacts without network access.
`pnpm verify:vsix` packages a temporary VSIX and inspects that exact archive against the
runtime allowlist.

## Local Installation

### VS Code

```sh
code --install-extension packages/vscode/one-dark-vivid-nights-0.2.0.vsix --force
```

Reload VS Code, then select **One Dark Vivid Nights** from the Color Theme picker.
To uninstall, select another theme and run:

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

No installation or verification command publishes any adapter.

### OpenCode TUI 1.18.9

OpenCode is a third sibling adapter, not an extension or plugin. Generate and verify its
canonical artifact before explicitly copying it for private use:

```sh
pnpm verify:opencode
mkdir -p ~/.config/opencode/themes
cp packages/opencode/themes/one-dark-vivid-nights.json \
  ~/.config/opencode/themes/one-dark-vivid-nights.json
```

For one project, copy the same canonical artifact to
`.opencode/themes/one-dark-vivid-nights.json` instead. Project-local discovery takes
precedence over the global theme when OpenCode resolves that project. Select the global
copy in `~/.config/opencode/tui.json` or the project copy in `.opencode/tui.json`:

```json
{ "theme": "one-dark-vivid-nights" }
```

Use OpenCode `1.18.9` in a terminal with `COLORTERM=truecolor` or `24bit`; the theme is
intentionally fixed dark and does not adapt to terminal light mode. If it is not found,
confirm the filename, selected `tui.json`, precedence, and byte identity with the
canonical package artifact, then restart OpenCode. Update by regenerating and explicitly
replacing the copied file. Roll back by selecting another theme and removing the copied
file. These copy steps do not modify configuration automatically or publish anything.

### Orca ADE

Run `pnpm generate` and load `packages/orca/plugin` as a development plugin on the
machine running Orca. Then select **One Dark Vivid Nights** for the app, editor, and
terminal in Orca settings. The package README describes Windows installation from WSL,
updates, and removal.

## Documentation

- [Architecture](docs/architecture.md)
- [Color semantics](docs/color-semantics.md)
- [Visual verification](docs/verification.md)
- [Engineering rules](docs/engineering.md)
- [Provenance](docs/provenance.md)
