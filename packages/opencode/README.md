# One Dark Vivid Nights for OpenCode TUI

This private workspace package generates one fixed dark OpenCode **TUI** theme for OpenCode
`1.18.9`. It is not a desktop or web theme, plugin, package publication, runtime command, agent,
tool, provider, or permission integration. Its only dependency is the local
`@one-dark-vivid-nights/core` palette and semantic-role package.

The canonical generated file is `themes/one-dark-vivid-nights.json`. Generation and verification
are offline; `$schema` is recorded for editor tooling and is never fetched by these scripts.

## Generate and verify

From the repository root:

```sh
pnpm --filter one-dark-vivid-nights-opencode generate
pnpm --filter one-dark-vivid-nights-opencode check-generated
pnpm --filter one-dark-vivid-nights-opencode verify:opencode
```

## Project-local installation for review

Do not create a tracked `.opencode` directory in this repository. Stage a disposable review project
outside the repository instead, preserving any other `/tmp/opencode` contents:

```sh
mkdir -p /tmp/opencode/one-dark-vivid-nights-phase-1/.opencode/themes
cp packages/opencode/themes/one-dark-vivid-nights.json \
  /tmp/opencode/one-dark-vivid-nights-phase-1/.opencode/themes/one-dark-vivid-nights.json
cat > /tmp/opencode/one-dark-vivid-nights-phase-1/.opencode/tui.json <<'EOF'
{"theme":"one-dark-vivid-nights"}
EOF
cd /tmp/opencode/one-dark-vivid-nights-phase-1
opencode
```

Before review, confirm the intended runtime and truecolor support:

```sh
opencode --version # expected: 1.18.9
printf '%s\n' "$COLORTERM" # expected: truecolor or 24bit
```

The generated document includes the complete stable 50-key OpenCode `1.18.9` vocabulary: 15 TUI
shell keys, 14 Markdown keys, 9 global syntax keys, and 12 diff keys. OpenCode exposes only global
syntax roles, not per-language captures or semantic-token distinctions.

Before phase-2 approval, inspect conversations, navigation, dialogs, menus, panels, selections,
focus borders, and error, warning, success, and informational states. Also inspect Markdown headings,
links, inline and block code, block quotes, emphasis, strong text, lists, images, and rules; highlighted
code comments, keywords, functions, variables, strings, numbers, types, operators, and punctuation;
and added, removed, context, hunk, highlighted, line-number, and background diff regions. The required
relationships are red headings, blue link labels, purple destinations, green code, gray comments and
block quotes, yellow emphasis and list items, orange strong text and numbers, cyan enumerations and
operators, and version-control add/remove text over existing near-black surfaces.

To roll back the local review, exit OpenCode and remove `/tmp/opencode/one-dark-vivid-nights-phase-1`;
no user configuration or repository file is changed. For later private installation, copy the canonical artifact to either
`~/.config/opencode/themes/one-dark-vivid-nights.json` or a project's
`.opencode/themes/one-dark-vivid-nights.json`, select it in `tui.json`, and retain the same rollback
procedure: select another theme, then remove the copied file. Project-local discovery takes
precedence when OpenCode resolves a project configuration.
