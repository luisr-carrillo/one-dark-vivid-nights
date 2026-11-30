# One Dark Vivid Nights

A static dark theme with vivid One Dark Pro syntax colors, pure-black editor and terminal
canvases, and Zinc interface surfaces.

## Dev-extension installation on Windows with WSL

Because Zed creates a Windows junction to the dev-extension source, installing directly from a WSL path (`\\wsl.localhost\...`) fails on Windows. Stage the extension on a native Windows path first.

1. Build the theme from the repository root: `pnpm generate`.
2. In Windows Explorer, open the WSL `packages/zed` directory and copy `extension.toml`, `LICENSE`, `NOTICE.md`, `README.md`, and `themes/` into a native Windows directory.
3. Open Zed and run `zed: install dev extension`.
4. Select the staged Windows folder:
   ```text
   C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed
   ```
5. Select **One Dark Vivid Nights** from the theme selector.

To roll back, pick another theme and uninstall the dev extension.

The Zed 1.30.2 style inventory and its reviewed defaults are documented in
`docs/verification.md` at the repository root. The published `v0.2.0` schema does not list
every property accepted by the Zed runtime.

## Local theme installation

For theme-only testing without a dev extension, copy
`themes/one-dark-vivid-nights.json` to:

```text
%APPDATA%\Zed\themes\one-dark-vivid-nights.json
```

Reload Zed, then select **One Dark Vivid Nights** from the theme selector.

## Syntax verification

Zed uses Tree-sitter captures by default because `semantic_tokens` defaults to `off`.
This theme defines every style name referenced by Zed's default semantic-token rules,
so when `semantic_tokens` is `"combined"` or `"full"`, LSP overlays keep the same
palette (types yellow, enum members cyan, parameters red, constants yellow, and so on).
Rust lifetime captures and language-specific lifetime semantic tokens use the type color.
In Git commit messages, change labels use the added, modified, and deleted colors. Zed's
Git grammar assigns file paths one shared capture rather than a capture per change kind.

One case a theme cannot control: JavaScript/TypeScript language servers report
`const` declarations as `variable` tokens with the `readonly` modifier, and Zed's
default rules do not distinguish them from plain variables, so they take the variable
color instead of the constant color. To keep `const` names in the constant color, add
this user rule to your Zed `settings.json`:

```json
{
  "global_lsp_settings": {
    "semantic_token_rules": [
      {
        "token_type": "variable",
        "token_modifiers": ["readonly"],
        "style": ["constant"]
      }
    ]
  }
}
```

Alternatively, keep `"semantic_tokens": "off"` (the default) to use pure Tree-sitter
colors, which already match this palette. To inspect which captures or semantic tokens
are applied to any token, run `dev: open highlights tree view` from the command palette.

## Bracket colorization

The theme supplies a five-level rainbow bracket cycle: purple, green, orange, cyan, then
yellow. Enable it in Zed `settings.json`; Zed repeats the theme accents after level five:

```json
{
  "colorize_brackets": true
}
```

VS Code uses the same five colors when `editor.bracketPairColorization.enabled` is `true`.

## Provenance

One Dark Vivid Nights is an independent theme by luisr-carrillo, inspired by Atom One
Dark and Binaryify One Dark Pro. It is not published or endorsed by those projects.
See `NOTICE.md` for attribution and `LICENSE` for the MIT terms.
