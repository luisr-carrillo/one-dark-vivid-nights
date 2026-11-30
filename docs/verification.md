# Visual Verification

Build and install the review artifact:

```sh
pnpm package
code --install-extension packages/vscode/one-dark-vivid-nights-0.2.0.vsix --force
```

Run **Developer: Reload Window**, select **One Dark Vivid Nights**, and check:

- The editor and terminal use pure black. Check how the Zinc shell, sidebars, menus,
  dialogs, inputs, and hover surfaces separate from that canvas.
- Active Explorer, Panel, and editor tabs use the shared active indicator. The unfocused
  active tab uses a quieter indicator.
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
- Verify the sidebar and Sticky Scroll, Settings inputs and dropdowns,
  Command Palette, IntelliSense, editor hover, menus, notifications, chat inputs, and a
  custom workbench confirmation (`window.dialogStyle: custom` where supported). Tab through
  controls to check focus. Native file pickers and system dialogs are outside theme control.
- Compare hover and keyboard focus separately on action icons and tabs. Hover should use a
  fill without a bright dashed outline. Check the active tab, panel underline, and split-button
  separators. In the editor, select across a comment, string, and keyword, then move focus to
  the sidebar. The selection fill should dim without forcing a single foreground. Matching
  occurrences should be quieter than the current selection and distinct from search results.
- Move the cursor between lines and hover the active tab in classic and Modern UI.
  The current line should use a fill without a box, and tab hover should not replace the active
  indicator. Compare floating frames with input borders; tab through the controls to distinguish
  the subdued resting edge from keyboard focus.
- Open Settings both as a modal editor and as a tab (`workbench.editor.useModal`).
  The modal Settings surface uses `editor.background` for both its shell and settings tree,
  so the theme keeps it black and separates it with a subtle frame (`editorWidget.border`
  in classic UI; `editor.border` is also shared by floating editors in Modern UI). Neither token
  changes the fill. A regular workbench confirmation instead uses
  `editorWidget.background`, and menus, hover cards and Quick Input have their own layers.
  Modern UI's compact density suppresses the top and left edges of the Settings frame in VS Code
  itself; set `window.density.layout` to `default` to see all four sides.
- The theme retains the Vivid syntax and ANSI colors. The original comments can fall
  below 4.5:1 over search and diff overlays, and ANSI black / bright black have low contrast on
  black. Combined decorations may also differ from the individual selection overlays tested.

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

The theme leaves six optional borders and the bracket-match foreground to VS Code (see
`packages/vscode/src/workbench-exceptions.ts`). In particular, declaring `editor.lineHighlightBorder`
paints a 2 px box even when a fill is present, and declaring a transparent tab hover border still
replaces the active underline. Omitting those colors keeps the native geometry and avoids the
extra lines. The remaining indicators (selection, keyboard focus, resize hover and validation)
use separate roles from decorative dividers and floating frames.
With bracket-pair colorization enabled, matching brackets keep their nesting color at the
cursor: only the match background and border are supplied, not a replacement foreground.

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
6. Check panel and pane focus, drag targets, UI text selections, active scrollbar and minimap
   thumbs, and panel overlays. Inspect CodeLens, breakpoints, and the current debugger line.
7. Review added, modified, deleted, renamed, ignored, and conflicting files, word diffs, diff
   hunks, and both sides of merge-conflict markers. Check the `COMMIT_EDITMSG` and
   `operators.cpp` fixtures under `fixtures/vscode` with the highlights tree. Zed's Git query
   gives change labels separate captures while paths share `string.special.path`. Both word
   and symbolic C++ operators use `operator` and retain the approved neutral color.
8. Check the pure-black editor and terminal against the Zinc title bar, sidebar, tabs, controls,
   and elevated surfaces. Select syntax and move focus away from the editor. Check search and
   diff overlays and all ANSI colors in the terminal. ANSI black and bright black have low
   contrast against the black terminal background.

If the dev extension does not load, regenerate the theme, confirm the staged JSON matches
`packages/zed/themes/one-dark-vivid-nights.json`, then reinstall the staged directory.

### Zed style inventory

The offline coverage test uses `packages/zed/src/style-registry.ts`, pinned to
[Zed 1.30.2, commit `610ea4b`](https://github.com/zed-industries/zed/blob/610ea4b8de1c6e887f03563f067278002f41256e/crates/settings_content/src/theme.rs).
The inventory contains 193 top-level style keys, including the three accepted deprecated
aliases. The generated theme defines 172 keys. The other 21 have individual reasons in
`packages/zed/src/style-exceptions.ts`, covering the aliases and native modal-editing
indicators. The first `players` entry sets the local cursor and selection; the local player
background and collaborator colors use Zed defaults.

Zed uses the local player selection for both the editor and the terminal. The shared selection
uses the VS Code editor's active-selection color, and Zed halves its opacity when the editor is
unfocused. Zed therefore controls the inactive opacity and uses the same selection color in
the terminal. Search matches retain distinct current and other-match colors in Zed. Syntax,
diagnostic, Git, and ANSI colors use the shared Vivid roles over the new surfaces.

To refresh the inventory, extract the serialized names from `ThemeStyleContent` and its
flattened `ThemeColorsContent` and `StatusColorsContent` in the pinned Zed source. Include
`serde(rename)` values, unrenamed fields, and accepted deprecated aliases, and exclude the
two flattened container field names. Compare the result with the generated style and classify
every omission. The local tests also check normalized shared-core colors and syntax mappings.
The published `v0.2.0` schema omits 30 currently emitted keys that the pinned runtime accepts.
The theme retains that schema URL, and the runtime source is the coverage reference.

Zed 1.23.2 and 1.30.2 have the same inventoried style fields. The original Zed 1.12.0 source
lacks `editor.code_lens.foreground`; this does not establish a minimum supported version.
The shared Git and C++ fixture captures were checked against the queries and pinned grammars
in Zed 1.23.2 and 1.30.2. The Git commit grammar captures the change kind and path separately,
and uses the same subject capture for the whole first line. The Zed 1.30.2 Rust query was
checked with a lifetime declaration. Rust uses `lifetime` for both the apostrophe and name,
and for its language-specific semantic-token rules. These parser checks do not establish the
appearance of the theme in Zed. The visual checks above remain pending for this update.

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
