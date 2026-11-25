# Visual Verification

Build and install the review artifact:

```sh
pnpm package
code --install-extension packages/vscode/one-dark-vivid-nights-0.2.0.vsix --force
```

Run **Developer: Reload Window**, select **One Dark Vivid Nights**, and check:

- Persistent surfaces use canvas; menus, dialogs, inputs, hovers, and Chat inlay surfaces
  use the darker elevated tone.
- Active Explorer, Panel, and editor tabs use the shared light active indicator.
- Errors and warnings render one wavy squiggle without a secondary flat line.
- TypeScript inlay hints use the active surface and normal foreground.
- Inspect representative fixture tokens with **Developer: Inspect Editor Tokens and
  Scopes** before and after enabling semantic highlighting.
- Check TypeScript, TSX, JSON, JSONC, HTML, CSS, Markdown, JavaScript, SCSS, TOML, Vue,
  XML, and YAML fixtures under `fixtures/syntax`.
- In `fixtures/vscode/COMMIT_EDITMSG`, the long subject tail is red, and modified/renamed,
  new, and deleted paths are yellow, green, and red respectively. In `operators.cpp`,
  inspect `not`, `or`, `and`, and `static_cast` along with the adjacent symbolic operators.
- In VS Code 1.147.0, repeat with Modern UI enabled and disabled in an isolated profile. Check
  empty editor groups, tabs, focus, selection, Sticky Scroll, Git and diff/merge views, the
  terminal, Chat, and the Agents window. Verify that the classic theme still loads and looks
  correct in VS Code 1.85.0.

## VS Code color inventory

The offline coverage test uses the union of 971 IDs from the
[pinned theme-color reference](https://github.com/microsoft/vscode-docs/blob/5077ff7a43118d4f7b595f4cee0ac4ee08dd570d/api/references/theme-color.md)
and 49 additional IDs registered in
[VS Code 1.147.0](https://github.com/microsoft/vscode/tree/8a14f0cc1b08d531eb83255ea3764ae22aa932b5).
To refresh the inventory, extract the backticked IDs from reference list entries
(``- `id`: …``); compare them to the literal first arguments of `registerColor` in non-test
TypeScript under `src/vs`, to the dynamically registered ANSI colors in `terminalColorRegistry.ts`,
and to each built-in `extensions/*/package.json` `contributes.colors[].id`. Record additional
registered IDs, and update the transparency list from the fourth `registerColor` argument
(`needsTransparency`). External extension contributions are not part of this inventory.

Each ID has either an explicit color or a reason in `packages/vscode/src/workbench-exceptions.ts`;
examples include deprecated aliases, reference IDs absent from the pinned runtime, and colors
whose absence preserves syntax, diagnostics, or ANSI contrast. `pnpm validate` checks the
partition and the required alpha channels without accessing the network. Coverage tests do
not replace the visual checks above.

## Zed

1. Run `pnpm generate`.
2. Stage `packages/zed` on the Windows filesystem at:

   ```text
   C:\Users\Luis R. Carrillo\dev\one-dark-vivid-nights-zed
   ```

   Zed's dev-extension installer cannot create a Windows junction to a direct WSL path.
3. In Zed, run `zed: install dev extension`, choose the staged directory, and select
   **One Dark Vivid Nights**.
4. Open the thirteen files under `fixtures/syntax` and inspect their native captures with
   `dev: open highlights tree view`.
5. Enable `colorize_brackets` in Zed settings to inspect the five-level purple, green, orange,
   cyan, yellow bracket cycle.

If the dev extension does not load, regenerate the theme, confirm the staged JSON matches
`packages/zed/themes/one-dark-vivid-nights.json`, then reinstall the staged directory.

## OpenCode TUI 1.18.9

1. Run `pnpm verify:opencode` and confirm `opencode --version` reports `1.18.9`.
2. Confirm `printf '%s\n' "$COLORTERM"` reports `truecolor` or `24bit`.
3. For a disposable project-local review, copy the canonical artifact to
   `/tmp/opencode/one-dark-vivid-nights-phase-3/.opencode/themes/one-dark-vivid-nights.json`
   and create `/tmp/opencode/one-dark-vivid-nights-phase-3/.opencode/tui.json` containing
   `{"theme":"one-dark-vivid-nights"}`. Do not modify global configuration for review.
4. Run `opencode` from that directory and inspect conversation text, navigation, dialogs,
   menus, panels, selections, focus, statuses, Markdown, global syntax, tool output, and all
   added/removed/context/hunk/highlight/line-number diff regions.
5. For private global use, explicitly copy the canonical artifact to
   `~/.config/opencode/themes/one-dark-vivid-nights.json` and select it in
   `~/.config/opencode/tui.json`; for one project, copy it to
   `.opencode/themes/one-dark-vivid-nights.json` and select it in `.opencode/tui.json`.
   Project-local discovery takes precedence.

The theme is intentionally fixed dark. If OpenCode does not load it, verify the exact
filename, selected `tui.json`, truecolor support, project-local precedence, and byte identity
with `packages/opencode/themes/one-dark-vivid-nights.json`, then restart OpenCode. Update by
regenerating and replacing the explicit copy. Roll back by selecting another theme and deleting
the corresponding copied JSON file.

## Rollback

Select another Color Theme, then uninstall the local VS Code extension:

```sh
code --uninstall-extension luisr-carrillo.one-dark-vivid-nights
```

For Zed, select another theme and uninstall the dev extension. The local staged directory
can then be removed; no registry state or user data needs migration. For OpenCode, select
another theme, then delete the global or project-local copied JSON (or remove the disposable
`/tmp/opencode/one-dark-vivid-nights-phase-3` review stage).

## Publication

Publication is deferred. No repository command has npm, VS Code Marketplace, Zed
extension-registry, OpenCode plugin, or OpenCode theme publication behavior, and hosted
continuous integration is intentionally deferred.
