# Engineering Rules

These rules govern all implementation code in this repository. They exist to keep the
theme source easy to change and easy to review.

## DRY (one source of truth)

- Every palette value, semantic role, validation rule, and generated artifact has exactly
  one canonical definition.
- When several roles intentionally share a color or behavior, they reference the shared
  definition; they never duplicate the source value or logic.
- Extraction happens only when the repeated code represents the same concept and has a
  concrete second use. Coincidental similarity stays local instead of being hidden behind
  a premature generic abstraction.

## KISS (keep it simple)

- Prefer plain data and small functions.
- Do not introduce classes, factories, dependency injection, plugin systems, or wrapper
  layers where direct composition expresses the problem.
- Prefer deletion or direct composition over abstraction that does not remove real
  duplication.
- When DRY and KISS appear to conflict, KISS wins.

## Single responsibility

- Every module and function has one clear responsibility and one primary reason to change.
- Expected boundaries: core palette data, semantic role composition, color validation,
  VS Code workbench mappings, ordered TextMate mappings, semantic-token mappings,
  deterministic rendering, and package inspection.
- Validation and file-system side effects stay out of immutable theme data.

## Dependency direction

- `packages/core` never imports a platform adapter.
- Adapters never import one another.
- Adapters never treat generated platform JSON as source.
- Raw brand color literals are not duplicated in adapters; adapters resolve core roles or
  named core palette values.

## Toolchain

- One shared toolchain lives in the root `devDependencies`: TypeScript 6, Vitest for
  tests, and the oxc stack — Oxlint for linting and Oxfmt for formatting. Exact versions
  are pinned in `package.json` and the lockfile.
- All project scripts invoke workspace-local tools through pnpm. No global tooling is
  required beyond the selected Node.js 24 and pnpm 11 versions.
