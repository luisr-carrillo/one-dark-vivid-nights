# Phase 2 Verification — VS Code Workbench And Local Package

**Status:** Awaiting human approval

## Scope

- Recorded platform decisions: minimum supported VS Code version `^1.85.0`
  (`engines.vscode`), local extension identifier `luisr-carrillo.onedark-vivid-nights`,
  and a vendored, version-compatible registry of 910 documented workbench color IDs
  (`packages/vscode/src/color-id-registry.ts`, pinned to microsoft/vscode-docs commit
  `4e2994ff65a58d3a231403950b465e0a1dfca99c`, extracted 2026-07-27).
- Extension manifest for exactly one static `vs-dark` theme: no `main`, no
  `activationEvents`, no commands, no settings, no variants, no Markdown preview, no
  runtime dependencies.
- Workbench, interaction, diagnostic, version-control, and integrated-terminal mappings
  authored from core roles (`packages/vscode/src/workbench.ts`, 280 emitted IDs):
  generic focus `#3e4452`, active-tab surface `#16191d`, cursor `#528bff`, editor
  selection `#67769660`, full ANSI terminal palette.
- Deterministic TypeScript rendering (`render.ts` + `theme-document.ts` + `generate.ts`)
  producing the tracked artifact `packages/vscode/themes/onedark-vivid-nights-color-theme.json`
  (byte-identical across runs; SHA-256 verified).
- 21 adapter tests: manifest invariants, supported workbench IDs, complete color
  resolution through core, no raw color literals in adapter source, document shape,
  deterministic rendering, tracked-artifact freshness, active-tab surface treatment.
- Local VSIX packaging with `@vscode/vsce` 3.9.2 (`pnpm package:vscode`) and local
  installation of the exact artifact.

**Core contract amendments (additive, disclosed per gate rules):** workbench mapping
revealed five missing neutral content and interaction roles, added without altering an approved
color: `content.foregroundMuted` (`#7f848e`, so UI text never borrows
`syntax.comment`), `interaction.accent` (`#61afef`, retained for links and thin active
indicators), `interaction.indicator` (`#4d78cc`, Night Flat compact-status blue),
`interaction.primaryAction` (`#30333d`, darker Night Flat control surface), and
`content.foregroundOnAccent` (`#f8fafd`, Night Flat compact-status foreground). Core
tests updated (98 passing).

## Changed files

Root: `package.json` (renamed to `onedark-vivid-nights-monorepo`; generate/package
scripts; `@vscode/vsce` dev dependency), `pnpm-workspace.yaml` (local-only build policy
for `vsce-sign`/`keytar`), `pnpm-lock.yaml`.

Core (amendment only): `src/content.ts`, `src/interaction.ts`,
`test/palette.test.ts`.

`packages/vscode/`: `package.json` (extension manifest), `tsconfig.json`, `LICENSE`,
`NOTICE.md`, `README.md`, `.vscodeignore`,
`src/{color-id-registry,workbench,theme-document,render,theme-file,generate}.ts`,
`test/{manifest,color-ids,resolution,document}.test.ts`,
`themes/onedark-vivid-nights-color-theme.json` (tracked, generated).

`openspec/changes/establish-theme-monorepo/`: `design.md`,
`specs/shared-theme-core/spec.md`, `tasks.md` checkboxes, this report.

## Automated command results

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | PASS |
| `pnpm run build` | PASS — core compiles to `dist/` |
| `pnpm run generate` | PASS — theme JSON written |
| `pnpm run typecheck` | PASS — 0 errors, both packages |
| `pnpm run lint` | PASS — oxlint, no findings |
| `pnpm run format:check` | PASS — oxfmt, 47 files (generated JSON is byte-stable under oxfmt) |
| `pnpm run test` | PASS — core 97/97, vscode 22/22 |
| `pnpm run validate` | PASS — full sequence |
| `pnpm run package:vscode` | PASS — `onedark-vivid-nights-0.1.0.vsix`, 7 files, 5.9 KB |
| Double generation SHA-256 | PASS — identical hashes |
| Registry validation | Caught and fixed 2 invalid IDs (`symbolIcon.enumeratorMemberForeground`, `symbolIcon.structForeground`) |

## Local installation evidence

- `code --install-extension packages/vscode/onedark-vivid-nights-0.1.0.vsix --force` →
  "Extension was successfully installed"; `code --list-extensions` shows
  `luisr-carrillo.onedark-vivid-nights`.
- Installed payload (WSL remote extensions dir) contains exactly: `package.json`,
  `themes/onedark-vivid-nights-color-theme.json`, `LICENSE.txt`, `NOTICE.md`,
  `readme.md`, `.vsixmanifest`.
- Installed manifest confirms `main: undefined`, `activationEvents: undefined`,
  `dependencies: undefined`, one theme contribution — the extension loads with no
  runtime dependencies and no activation.

## Review Iteration 2 — Flat Persistent Chrome

Visual review found unwanted persistent black/gray variation: inactive editor tabs,
Explorer section headers, and the title/menu/status chrome were using `chrome`
(`#080909`) or `active` (`#16191d`) instead of the approved editor canvas. The revision
now applies the editor canvas (`#0e1013`) to all persistent workbench regions:

- Activity bar, side bar, title bar (active and inactive), status bar, panel, terminal,
  breadcrumb, and editor-group header.
- Active, inactive, selected, and unfocused tab backgrounds.
- Explorer and panel section headers (`OPEN EDITORS`, `NPM SCRIPTS`, `OUTLINE`, etc.).
- The menu-bar baseline (`File`, `Edit`, `Selection`, etc.); its hovered/open state is
  the one intentionally elevated interaction surface.

Separation now comes from restrained `#181b20` subtle dividers and the existing
`#b4b4b4` active-tab border. The menu-bar hover/open state uses the filled `#1e2227`
elevated surface without an outline. Only transient overlays remain elevated:
menus, command palette, suggestions, hovers, notifications, input controls, and
selected/hovered list rows. This preserves accessibility feedback without returning to
a multi-background workbench.

`document.test.ts` now asserts every persistent chrome surface equals
`editor.background`, permanent region dividers use the subtle boundary, and the
menu-bar hover/open state is filled with no outline. The revised VSIX was rebuilt and
reinstalled locally with `--force`.

## Review Iteration 3 — Legacy Git Decoration Alignment

The old generated artifact and current artifact were compared directly. Their five
historical Vivid Nights Git decoration colors are identical:

| State | Color |
| --- | --- |
| Added | `#109868` |
| Modified | `#948b60` |
| Deleted | `#9a353d` |
| Renamed | `#528bff` |
| Ignored | `#636b78` |

The visual discrepancy came from five extra mappings in the new adapter
(`untracked`, `conflicting`, `stageModified`, `stageDeleted`, and `submodule`) that
the old implementation left to VS Code. Those overrides were removed so the emitted
Git decoration scope and colors exactly matched the prior Vivid Nights artifact at that
point. This was superseded by the explicit Night Flat decision in review iteration 4.

## Review Iteration 4 — Stock Night Flat Git Decorations

User decision: **Night Flat defaults**. Stock OneDark-Pro Night Flat explicitly maps
only `gitDecoration.ignoredResourceForeground` (`#636b78`) and lets VS Code provide
the active Git-resource colors. The adapter now matches that behavior: added, modified,
deleted, and renamed resource decorations are intentionally absent from the emitted
theme, while ignored resources retain the Night Flat gray. The Git-decoration regression
test now enforces this one-key scope. The revised VSIX was rebuilt and reinstalled
locally with `--force`.

## Review Iteration 5 — Night Flat Badges And Primary Controls

Direct comparison of the reported blue controls found that the adapter had incorrectly
reused bright Vivid link blue (`#61afef`) for unrelated UI surfaces. Night Flat instead
uses `#4d78cc` for activity-bar and remote-status badges, `#23272e` for generic count
badges, and `#404754` for primary buttons such as Source Control commit. The adapter
now follows those values through the core `interaction.indicator` and
`interaction.primaryAction` roles. Badge and action text use the existing bright/normal
content ink; this was superseded by the exact Night Flat foreground alignment in review
iteration 6. `button.hoverBackground` is omitted so VS Code supplies the same default
hover behavior as Night Flat. A regression test guards all of these choices. The revised
VSIX was rebuilt and reinstalled locally with `--force`.

## Review Iteration 6 — Night Flat Badge And Button Foregrounds

The Night Flat artifact uses near-white `#f8fafd` for activity-bar and remote-status
badge text. The adapter now maps those foregrounds through
`content.foregroundOnAccent`. Night Flat leaves generic badge and button foregrounds
unset; the adapter now does the same, allowing VS Code to render its default white
foregrounds. The regression test confirms the explicit near-white compact-status text
and absence of generic badge/button foreground overrides. The revised VSIX was rebuilt
and reinstalled locally with `--force`.

## Review Iteration 7 — Unified Elevated Surfaces

User decision: all transient popups, poppers, modal-like widgets, and input surfaces
share the Vivid Nights elevated background `#1e2227`; the primary Source Control commit
button remains the intentional `#404754` action-surface exception. Existing input,
menu, quick-pick, hover, suggestion, notification, and peek-title mappings already used
the elevated surface. This revision adds the missing Copilot Chat request/bubble/slash
command mappings, debug toolbar and exception widget, keybinding labels, hover status
bar, notification-center border, and notification-toast border. Selections and semantic
validation/error states retain their distinct colors. A regression test verifies every
normal transient background resolves to `surfaces.elevated`. The revised VSIX was rebuilt
and reinstalled locally with `--force`.

## Review Iteration 8 — Darker Elevated Surface

User decision: darken the normalized elevated surface slightly. The canonical
`surfaces.elevated` value changed from `#1e2227` to OneDark-Pro Night Flat's
`#1d1f23` input surface. The OpenSpec design and shared-core requirement were updated
with this user-directed palette adjustment. The normal foreground (`#abb2bf`) retains a
7.74:1 contrast ratio against the darker surface; it remains visibly elevated over the
`#0e1013` canvas at 1.15:1. Because every popup/input mapping uses
`surfaces.elevated`, menus, Chat/Copilot input, suggestions, hovers, notifications,
and related transient surfaces changed together. The primary commit button remains the
separate `#404754` action surface. The revised VSIX was rebuilt and reinstalled locally
with `--force`.

## Review Iteration 9 — Darker Primary Actions

User decision: darken primary buttons while preserving their distinction from elevated
containers. `interaction.primaryAction` changed from `#404754` to OneDark-Pro Night
Flat's `#30333d` secondary-control surface: darker than the previous primary-action
color, but still visibly lighter than elevated `#1d1f23`. It provides a 12.60:1 contrast
ratio for VS Code's white button text and a 1.31:1 distinction from elevated surfaces.
This applies to Source Control commit and every platform primary button mapped through
`button.background`. The revised VSIX was rebuilt and reinstalled locally with `--force`.

## Review Iteration 10 — Borderless Active Tabs

User decision: reject the initial `#b4b4b4` active-tab border. Active, selected, and
unfocused-active tabs now use the approved active surface `#16191d`; their top and
bottom border IDs match that same color and therefore disappear visually. Inactive tabs
remain on the `#0e1013` editor canvas. The unused tab-marker palette value and
interaction role were removed. The renderer test now verifies that the tonal active-tab
surface, rather than a visible border, distinguishes the active tab. The revised VSIX
was rebuilt and reinstalled locally with `--force`.

## Review Iteration 11 — Bottom-Only Active Tab Indicator

User decision: retain a subtle current-tab indicator analogous to the active Explorer
item. The active and unfocused-active tab backgrounds remain `#16191d`; the top borders
continue to match that background and remain invisible, while the bottom borders use the
existing Vivid active indicator `#61afef`. The active-tab test now verifies this
bottom-only treatment. The revised VSIX was rebuilt and reinstalled locally with
`--force`.

## Review Iteration 12 — Shared White Active Indicators

User decision: active Explorer/Activity Bar, Panel tabs, and editor tabs should use one
white indicator language. The Activity Bar foreground and active border, Panel active
border, and active/unfocused-active editor-tab bottom borders now use `#d7dae0`, the
OneDark-Pro Night Flat Activity Bar foreground. The active tab retains its invisible top
border and `#16191d` active surface. A regression test verifies every participating
indicator resolves to the same core content role. The revised VSIX was rebuilt and
reinstalled locally with `--force`.

## Review Iteration 13 — Single-Channel Diagnostic Squiggles

Post-approval syntax review exposed a double diagnostic underline: the desired wavy
foreground squiggle plus an unwanted flat line from explicit diagnostic border keys.
OneDark-Pro Night Flat maps `editorError` and `editorWarning` foregrounds without these
borders. The adapter now removes error, warning, info, and hint border keys while
retaining their approved foreground roles. A regression test verifies this one-channel
diagnostic behavior. The corrected VSIX was rebuilt and installed locally for the Phase
3 review.

## Engineering-quality review

- **Duplicated mappings:** none found. Every value in `workbench.ts` references a core
  role; a test proves zero hex literals in adapter source and that every emitted color
  is a member of the core value set. Conceptually distinct IDs may share one core role
  (e.g. hover states reuse `surfaces.active`) — intentional role reuse, not duplicated
  sources of truth.
- **Unnecessary indirection:** mapping is one flat frozen record with section comments;
  rendering is one `sortRecord` helper plus a fixed-order serializer; generation is a
  single entry module. No factories, registries, or config systems.
- **Mixed responsibilities:** separated as mapping data (`workbench.ts`), document
  composition (`theme-document.ts`), serialization (`render.ts`), artifact location
  (`theme-file.ts`), ID registry (`color-id-registry.ts`), and the side-effecting entry
  point (`generate.ts`). Tests import only side-effect-free modules.
- **Dependency direction:** the adapter imports only `@onedark-vivid-nights/core`
  (workspace dev dependency, build-time only); core imports nothing; the generated JSON
  is never read back as source. The packaged VSIX contains no core code.

## Manual visual checklist

The theme is already installed locally. Select **OneDark Vivid Nights** in the Color
Theme picker and review:

1. **Unified persistent surfaces** — editor, side bar, activity bar, panel, title bar,
   status bar, terminal, inactive tabs, Explorer section headers, and the resting
   menu bar all use the `#0e1013` editor canvas. Major regions are separated by subtle
   dividers, not by competing background shades.
2. **Menu-bar interaction** — hover or open `File`, `Edit`, or `Selection`: it uses a
   clean filled `#1d1f23` background with no dashed/focus outline. The dropdown itself
   remains elevated for legibility.
3. **Active and inactive tabs** — the active tab uses `#16191d` with a `#d7dae0` bottom
   indicator and no visible top border; inactive tabs stay on the `#0e1013` canvas with
   muted labels. Confirm that this reads as a current-tab marker without becoming a heavy
   outline.
4. **Focus** — move focus between editor, side bar, panel, and widgets; the focused
   boundary uses `#3e4452` and is visible but not loud.
5. **Selection** — editor selection `#67769660` keeps text readable; selected symbol
   highlights (yellow-tinted) and find matches (orange-tinted) are distinguishable.
6. **Menus** — dropdown menus: elevated surface, selected row uses
   the selected-control tone with bright text.
7. **Command palette** — quick open: elevated surface, focused row clearly highlighted,
   group separators subtle.
8. **Widgets** — hover, suggestion widget, parameter hints, peek view, notifications:
   elevated surfaces with strong-but-thin borders; links are blue.
9. **Diagnostics** — open a file with errors/warnings (or the Problems panel): error
   squiggles use the deep red, warnings orange, info blue, hints muted gray; list
   entries use the bright diagnostic tones.
10. **Version-control decorations** — in a dirty git repo: added green, modified olive,
   deleted red, renamed blue, ignored dimmed in the explorer; gutter indicators match.
11. **Integrated terminal** — open a terminal: canvas background, readable foreground,
    `#528bff` cursor; run a command with colored output (e.g. `ls --color`) and scan
    all sixteen ANSI colors for legibility.

## Risks

- The active-tab surface may be too subtle against the now-unified Vivid Nights canvas;
  verify it remains identifiable during normal editing before approval.
- Primary-button hover is intentionally left to VS Code, matching Night Flat rather
  than introducing another custom control surface.
- `diffEditor` and merge-conflict colors are unset (VS Code defaults apply) because no
  canonical translucent added/deleted tones exist in the approved palette. If the
  defaults clash, candidate fix: add canonical diff-alpha roles to core in a follow-up.
- Bracket-pair colorization uses VS Code defaults (rainbow); One Dark-style bracket
  hues were not assumed. Flag at the gate if undesirable.
- The vendored color-ID registry tracks current stable documentation; the `^1.85.0`
  floor is safe because all emitted IDs are long-stable, but the registry should be
  re-extracted if the floor is raised later.

## Approval

**Approval text:** "I think everything is in sync and looks well for this phase 2. It's
now approved. I just commited the changes. Procees to next step."

**Approval date:** 2026-07-27
