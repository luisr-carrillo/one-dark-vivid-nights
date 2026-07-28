# Visual Verification

Build and install the review artifact:

```sh
pnpm package
code --install-extension packages/vscode/one-dark-vivid-nights-0.1.0.vsix --force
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
  XML, and YAML fixtures under `fixtures/vscode`.

## Rollback

Select another Color Theme, then uninstall the local extension:

```sh
code --uninstall-extension luisr-carrillo.one-dark-vivid-nights
```

## Publication

Publication is deferred. No repository command has npm or Marketplace publish behavior,
and hosted continuous integration is intentionally deferred.
