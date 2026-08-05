## Context

The repository currently has one platform-neutral core and two sibling editor adapters:

```text
                  +-> packages/vscode -> generated editor theme -> private VSIX
packages/core ---+
                  +-> packages/zed    -> generated editor theme -> private dev extension
```

OpenCode `1.18.9` is installed locally and loads custom TUI themes from JSON files under a global config directory or project `.opencode` directory. OpenCode themes are not editor extensions: their vocabulary covers TUI interface states, diffs, rendered Markdown, and a small global syntax taxonomy. The public schema at `https://opencode.ai/theme.json` and upstream runtime types are maintained separately. The public schema requires only six keys, while the runtime TypeScript contract expects 50 stable color keys and has weak shape validation. Recent runtime source also contains optional keys that the live public schema rejects.

The adapter must therefore generate a complete, conservative document from core, validate it more strictly than OpenCode itself, and remain independent from VS Code, Zed, OpenCode plugins, and externally generated themes.

## Goals / Non-Goals

**Goals:**

- Add `packages/opencode` as a private sibling adapter that depends only on core.
- Generate one fixed dark theme artifact named `themes/one-dark-vivid-nights.json`.
- Populate all 50 stable OpenCode TUI color keys with approved core-backed relationships.
- Preserve the existing Markdown relationship: red headings, blue link text, purple destinations, green code, and gray block quotes.
- Preserve the core syntax taxonomy through OpenCode's nine global syntax keys.
- Produce readable JSON whose raw definitions are directly traceable to core.
- Detect missing keys, unsupported keys, malformed colors, invalid references, schema/runtime drift, stale files, and unexpected outputs before installation.
- Support explicit global and project-local installation and rollback without publication.
- Integrate the package into existing deterministic root workflows and phased private review.

**Non-Goals:**

- OpenCode desktop/web themes, which use a separate format.
- An OpenCode plugin, agent, command, tool, provider, permission rule, or runtime integration.
- Light mode, multiple variants, terminal-palette adaptation, or ANSI-index output.
- New core colors or OpenCode-specific core semantic roles.
- Automatic mutation of the user's OpenCode config during normal generation or validation.
- npm, plugin registry, theme registry, or other publication.

## Decisions

### Use a third sibling generator package

The dependency graph becomes:

```text
                  +-> packages/vscode  -> themes/*.json -> VSIX
packages/core ---+-> packages/zed      -> themes/*.json -> dev extension
                  +-> packages/opencode -> themes/*.json -> TUI custom theme
```

`packages/opencode` will have package-local contracts, mappings, renderer, generator, freshness checker, offline verifier, tests, README, and one tracked artifact. It will import `@one-dark-vivid-nights/core` only. Root parity checks may compare evidence across adapters, but no adapter may import a sibling.

Alternative considered: check a hand-authored theme into `.opencode/themes`. Rejected because it would duplicate the palette, provide no build-time provenance, blur package source with installation state, and be difficult to validate against schema/runtime drift.

Alternative considered: implement an OpenCode plugin and use `oc-themes`. Rejected because the theme requires no runtime behavior, private filesystem discovery is already native, and a plugin would create unnecessary capability and distribution surface.

### Target the TUI custom-theme contract only

The generated file will use `$schema: https://opencode.ai/theme.json`, a `defs` object, and a `theme` object. The filename defines the registry identifier `one-dark-vivid-nights`; there is no theme name field or extension manifest.

OpenCode's desktop/web theme format is a separate product surface and is excluded. Tests and documentation will explicitly call this package an OpenCode TUI adapter.

### Emit one fixed dark palette

Every theme value will be a definition reference rather than a `{ dark, light }` pair. One Dark Vivid Nights is intentionally a single static dark theme; terminal light-mode detection must not invent a second palette. The package will require truecolor support for accurate rendering.

Alternative considered: duplicate the same value under `dark` and `light`. Rejected as semantically misleading and unnecessarily verbose.

Alternative considered: derive a new light palette. Rejected because variants and unapproved colors are outside the project's single-theme contract.

### Generate readable definitions and reference them from all theme keys

`defs` will contain the unique core colors used by the adapter under stable semantic or palette names. Every entry in `theme` will reference one definition. Validation will enforce:

- Each raw definition is an approved `#RRGGBB` core leaf.
- Every theme reference resolves.
- No circular reference exists.
- No theme entry contains an adapter-authored raw color.
- Unused or duplicate definitions are rejected where practical.

This preserves core as the source of truth while keeping the installed JSON understandable. Directly repeating resolved hex values was considered but rejected because it obscures relationships and creates noisy generated output.

### Implement all 50 stable keys and omit unstable runtime extensions

The local TypeScript contract will enumerate the 50 keys common to the live public schema and OpenCode `1.18.9` runtime:

- 7 primary/status keys
- 2 text keys
- 3 background keys
- 3 border keys
- 12 diff keys
- 14 Markdown keys
- 9 syntax keys

The adapter will not initially emit `selectedListItemText`, `backgroundMenu`, or `thinkingOpacity`. Recent runtime source supports defaults for these fields, but schema deployment is inconsistent and the live schema rejects at least some of them. Runtime permissiveness is not considered support.

The contract will record compatibility with OpenCode `1.18.9`. Upstream key changes require an explicit adapter review rather than silent acceptance.

### Map TUI interface roles directly from core

The principal relationships are:

| OpenCode domain | Core relationship |
|---|---|
| `primary` | `interaction.accent` blue |
| `secondary` | `syntax.keyword` purple |
| `accent` | `syntax.operator` cyan |
| `error` | `diagnostics.error` |
| `warning` | `diagnostics.warning` |
| `success` | `syntax.string` vivid green |
| `info` | `diagnostics.info` |
| `text` | `content.foreground` |
| `textMuted` | `content.foregroundMuted` |
| `background` | `surfaces.canvas` |
| `backgroundPanel` | `surfaces.chrome` |
| `backgroundElement` | `surfaces.active` |
| `border` | `boundaries.strong` |
| `borderActive` | `boundaries.focus` |
| `borderSubtle` | `boundaries.subtle` |

OpenCode-only relationships reuse existing semantic meanings. They do not justify new core roles without demonstrated use by another adapter.

### Preserve approved Markdown and syntax behavior

OpenCode exposes independent Markdown link label and destination keys, allowing the approved relationship without capture compromises:

| OpenCode key | Core relationship |
|---|---|
| `markdownText` | syntax/content foreground |
| `markdownHeading` | variable red |
| `markdownLinkText` | function blue |
| `markdownLink` | keyword purple |
| `markdownCode` | string green |
| `markdownBlockQuote` | comment gray |
| `markdownEmph` | type yellow |
| `markdownStrong` | constant orange |
| list item | type yellow |
| list enumeration | operator cyan |
| images/image text | corresponding link destination/label roles |
| code block | foreground |

The nine syntax keys map directly to comment, keyword, function, variable, string, number, type, operator, and foreground punctuation. OpenCode does not expose per-language or semantic-token distinctions, so the adapter will not reproduce VS Code TextMate selectors or Zed captures.

### Use existing version-control and surface roles for diffs

Ordinary added and removed text will use `versionControl.added` and `versionControl.deleted`. Highlighted additions and removals will use vivid `syntax.string` and `syntax.variable`. Context uses muted content; hunk headers use cyan/operator or the closest approved signal relationship. Diff backgrounds and line-number backgrounds will use existing near-black surfaces and boundaries.

No new tinted diff backgrounds will be added to core solely for OpenCode. The trade-off is less hue in large diff backgrounds, while text and highlight colors retain clear semantic distinction.

### Validate locally and offline

Generation and validation will not fetch the mutable schema URL. A focused local contract will validate the supported subset, while documentation records the upstream schema URL and target version. Tests will cover:

- Package and single-artifact metadata
- Exact 50-key inventory
- Definition naming and color syntax
- Reference resolution and cycles
- Core-only raw color provenance
- Domain mapping relationships
- Deterministic rendering
- Missing, stale, malformed, non-file, and unexpected outputs
- Absence of plugin and publication capability

`verify:opencode` will combine metadata, document, inventory, reference, provenance, and determinism checks. Root `validate` will invoke package typecheck, tests, checking, and verification through normal workspace recursion.

### Keep installation explicit

The canonical artifact remains under `packages/opencode/themes`. Documentation will provide explicit copy/staging procedures for:

```text
Global:  ~/.config/opencode/themes/one-dark-vivid-nights.json
Project: .opencode/themes/one-dark-vivid-nights.json
```

Selection uses `theme: "one-dark-vivid-nights"` in `tui.json`. Generation will not edit global or project config. An implementation may add an explicit staging helper only if its destination and overwrite behavior are transparent and separately invoked; ordinary validation must remain side-effect free.

### Use three approval-gated phases

1. **Package and TUI shell:** package, contract, defs, interface/status mappings, deterministic artifact, tests, global/project installation instructions, and native shell review.
2. **Markdown, syntax, and diffs:** complete all 50 mappings, visual conversation/Markdown/code/diff review, and accepted platform limitations.
3. **Hardening:** strict rejection tests, root integration, documentation, clean deterministic verification, rollback, final private review, and no-publication confirmation.

Each phase produces a report and stops at a user-only gate.

## Risks / Trade-offs

- **Unversioned mutable schema** → Pin the local contract and documentation to OpenCode `1.18.9`; validate offline; require deliberate compatibility updates.
- **Public schema and runtime type disagree** → Emit the complete common 50-key vocabulary and avoid optional runtime-only fields.
- **Weak upstream runtime validation** → Reject malformed, incomplete, unknown, unresolved, or stale documents locally before installation.
- **Terminal color variation** → Require truecolor and document that terminal rendering, font, and contrast settings can still affect perception.
- **Fixed dark theme selected in a light terminal mode** → Document that the theme intentionally remains dark; provide rollback rather than automatic adaptation.
- **Diff backgrounds cannot be tinted without new colors** → Reuse approved dark surfaces and rely on vivid text/highlight roles; evaluate readability during phase 2.
- **Project-local name collisions and precedence ambiguity** → Use the unique filename `one-dark-vivid-nights.json`, document precedence, and validate the exact installed path during review.
- **OpenCode TUI and desktop themes are easy to confuse** → Name the package and docs explicitly as TUI-only and validate against the TUI schema only.

## Migration Plan

1. Add and validate the package without installing it globally.
2. Generate the canonical artifact and copy it to a project-local `.opencode/themes` directory for phase-1 review.
3. Select the theme through project `tui.json`, inspect the TUI, and roll back by selecting the prior theme and removing the copied file.
4. Complete Markdown/syntax/diff review before global installation is approved.
5. For final private use, copy the approved artifact to `~/.config/opencode/themes` and select it in the user's TUI config.
6. Update by regenerating and explicitly replacing the copied artifact. Roll back by selecting another theme and deleting the copied file.

No migration step publishes or registers the theme externally.

## Open Questions

- Whether an explicit global staging command is valuable after manual installation has been validated; the default design remains documentation-only copying.
- Whether future OpenCode releases make `selectedListItemText`, `backgroundMenu`, and `thinkingOpacity` schema-stable enough for a later change.
- Whether diff readability using only existing opaque core surfaces is sufficient during native phase-2 review.
