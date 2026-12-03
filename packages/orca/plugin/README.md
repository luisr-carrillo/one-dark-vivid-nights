# One Dark Vivid Nights for Orca

A dark theme for Orca 1.4.281 and later with Zinc interface surfaces, a black editor
and terminal, vivid syntax colors, and the matching 16-color ANSI palette.

## Local installation

Run `pnpm generate` and `pnpm verify:orca` from the repository root. Load this
directory as a development plugin on the machine running Orca.

```sh
orca plugin validate packages/orca/plugin --json
orca plugin dev load /absolute/path/to/packages/orca/plugin --json
```

In Orca, select **One Dark Vivid Nights** under **Settings → Appearance** for the dark
app theme. The editor theme can follow the app or be selected separately in the same
section. Select the matching palette under **Settings → Terminal**.

For a pure-black chat canvas, turn on **Settings → Chat UI → Match terminal interface**
and select this theme's terminal palette. Orca then uses the terminal's colors, font, and
font size in chat. Orca 1.4.281 derives the default chat canvas and does not expose it as
an app theme token.

On Windows with a WSL checkout, copy the contents of `packages/orca/plugin` to a native
Windows folder such as `C:\Users\<username>\dev\one-dark-vivid-nights-orca`, then
run the load command from Windows with that folder's path. Copy regenerated files to
the same folder and run `orca plugin dev reload <folder> --json` after later changes.

To remove the development plugin, select another app, editor, and terminal theme and
run `orca plugin dev unload <folder> --json`.

## Syntax and color behavior

The app theme covers the 75 public Orca 1.4.281 color tokens. The syntax rules come
from the same source as the VS Code theme and follow Orca's longest-scope matching.
Orca-specific rules cover JSON and YAML keys, stylesheet tokens, markup punctuation
and XML entities. Markdown heading markers and prose use the VS Code theme's colors.
The plugin also provides a TextMate grammar for `.toml` files, so booleans and table
headers are recognized by the editor.

The default text color matches the VS Code theme. Orca shares that color between
the editor and parts of the app that use its base foreground.

Orca retains its built-in tokenizers for JavaScript, TypeScript, CSS, SCSS, HTML,
JSON and Markdown. The plugin assigns one color to each token Monaco emits. In the
fixtures, `formatUser` and `userName` both produce `identifier.js`, while TSX
attributes and ordinary TypeScript identifiers both produce `identifier.ts`.
SCSS uses one token for both a number and its unit, and HTML emits entities as
plain text. Those distinctions require changes to the corresponding tokenizer.
The colors for nested brackets come from Monaco's built-in palette.
[Orca syntax reference](https://github.com/stablyai/orca/blob/v1.4.281/docs/reference/plugin-syntax.md#how-orca-uses-it) ·
[Orca editor theme mapping](https://github.com/stablyai/orca/blob/v1.4.281/src/renderer/src/lib/editor/appearance/plugin-monaco-theme.ts)

The terminal selection is composited over black because Orca terminal themes use
opaque hex colors.

Orca may ignore the theme's sidebar and chat colors when those surfaces are configured
to match the terminal. Orca also applies its own contrast checks before painting colors.
