## Why

One Dark Vivid Nights now has a stable platform-neutral core and an approved VS Code adapter, but it cannot yet be used in Zed. A native Zed adapter can reuse the approved visual contract while translating it into Zed's UI and Tree-sitter syntax vocabulary without coupling either editor implementation to the other.

## What Changes

- Add a private theme-only Zed extension that contributes exactly one static dark theme for local development installation.
- Generate and track the native Zed theme JSON deterministically from the shared core, with no copied palette and no dependency on the VS Code adapter.
- Map Zed UI, editor, diagnostic, version-control, terminal, and syntax concepts to the approved Vivid Nights roles while accepting documented platform-specific differences.
- Reuse the existing thirteen syntax fixtures through a platform-neutral fixture location and add Zed-specific concept evidence and visual review.
- Add generated-artifact checks, metadata validation, documentation, and explicit user-only approval gates for Zed workbench, syntax, and final private-use review.
- Generalize shared verification requirements so each adapter change defines its own ordered phases and native visual inspection steps.
- Keep Zed extension-store publication, theme variants, runtime code, Rust/WASM, language extensions, and changes to the approved core palette out of scope.

## Capabilities

### New Capabilities

- `zed-theme`: Defines the single static Zed theme, native style and syntax mappings, deterministic generated artifact, private dev-extension metadata, and local installation behavior.

### Modified Capabilities

- `theme-verification`: Generalizes automated and manual verification from the original VS Code-specific phase sequence to adapter-defined validation and approval phases.

## Impact

- Adds a third private workspace package under `packages/zed` that depends on `@one-dark-vivid-nights/core` only at build and test time.
- Moves shared syntax fixtures from the VS Code-named fixture directory to a platform-neutral location and updates VS Code references without changing fixture contents or approved VS Code output.
- Extends root generation, checking, validation, architecture, installation, and verification documentation for Zed.
- Produces one tracked Zed theme JSON and a local theme-only dev extension; no registry publication or runtime dependency is introduced.
