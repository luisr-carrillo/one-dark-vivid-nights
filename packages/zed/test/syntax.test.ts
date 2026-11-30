import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import {
  builtInZedCaptures,
  documentedZedCaptures,
  officialQueryZedCaptures,
  semanticTokenStyleNames,
  syntaxConcepts,
} from '../src/concepts.ts';
import { createThemeFamily } from '../src/theme-family.ts';

const FIXTURES_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  '..',
  'fixtures',
  'syntax',
);

describe('Zed fixture concept matrix', () => {
  it('covers every supported fixture', () => {
    expect(new Set(syntaxConcepts.map((concept) => concept.fixture))).toEqual(
      new Set([
        'typescript.ts',
        'component.tsx',
        'settings.json',
        'settings.jsonc',
        'index.html',
        'styles.css',
        'README.md',
        'javascript.js',
        'styles.scss',
        'config.toml',
        'component.vue',
        'document.xml',
        'config.yaml',
      ]),
    );
  });

  it('resolves TypeScript fixture imports through local support types', () => {
    const fixture = readFileSync(join(FIXTURES_DIR, 'typescript.ts'), 'utf8');
    const support = readFileSync(join(FIXTURES_DIR, '..', 'support', 'types.ts'), 'utf8');

    expect(fixture).toContain('from "../support/types.js"');
    expect(support).toContain('export class UserAlias');
    expect(support).toContain('export function Decorator');
    expect(support).toContain('export type ReadonlyRecord');
  });

  it('associates each marker with an available core syntax role', () => {
    for (const concept of syntaxConcepts) {
      const fixture = readFileSync(join(FIXTURES_DIR, concept.fixture), 'utf8');
      expect(fixture, `${concept.fixture} must contain ${concept.marker}`).toContain(
        concept.marker,
      );
      expect(fixture, `${concept.fixture} must contain target ${concept.target}`).toContain(
        concept.target ?? concept.marker,
      );
      expect(theme.syntax[concept.role], `${concept.role} must be available`).toBeDefined();
    }
  });

  it('maps every documented capture to a color in the generated theme', () => {
    const { style } = createThemeFamily().themes[0]!;
    const syntax = style.syntax ?? {};

    for (const concept of syntaxConcepts) {
      expect(
        syntax[concept.capture],
        `${concept.capture} must be mapped for ${concept.fixture}:${concept.marker}`,
      ).toBeDefined();
    }
  });

  it('emits the documented core role for every fixture concept', () => {
    const { style } = createThemeFamily().themes[0]!;
    const syntax = style.syntax ?? {};

    for (const concept of syntaxConcepts) {
      const expected = `${theme.syntax[concept.role]}ff`;
      expect(
        syntax[concept.capture]?.color,
        `${concept.capture} must use ${concept.role} for ${concept.fixture}:${concept.marker}`,
      ).toBe(expected);
    }
  });

  it('maps Markdown link text to blue and URIs to purple', () => {
    const syntax = createThemeFamily().themes[0]!.style.syntax ?? {};

    expect(syntax['link_text.markup']?.color).toBe(`${theme.syntax.function}ff`);
    expect(syntax['link_uri.markup']?.color).toBe(`${theme.syntax.keyword}ff`);
  });

  it('styles Git commit change captures and C++ operators with the approved roles', () => {
    const fixtureDirectory = join(FIXTURES_DIR, '..', 'vscode');
    const commit = readFileSync(join(fixtureDirectory, 'COMMIT_EDITMSG'), 'utf8');
    const cpp = readFileSync(join(fixtureDirectory, 'operators.cpp'), 'utf8');
    const syntax = createThemeFamily().themes[0]!.style.syntax ?? {};

    for (const change of ['modified:', 'renamed:', 'new file:', 'deleted:']) {
      expect(commit).toContain(change);
    }
    expect(syntax['diff.delta']?.color).toBe(`${theme.syntax.type}ff`);
    expect(syntax['diff.delta.moved']?.color).toBe(`${theme.syntax.type}ff`);
    expect(syntax['diff.plus']?.color).toBe(`${theme.syntax.string}ff`);
    expect(syntax['diff.minus']?.color).toBe(`${theme.syntax.variable}ff`);

    for (const operator of ['not', 'or', 'and', '&&', '!=']) {
      expect(cpp).toContain(operator);
    }
    expect(syntax.operator?.color).toBe(`${theme.syntax.foreground}ff`);
  });

  it('covers Rust lifetime captures and semantic tokens', () => {
    const syntax = createThemeFamily().themes[0]!.style.syntax ?? {};

    expect(syntax.lifetime?.color).toBe(`${theme.syntax.type}ff`);
  });
});

describe('Zed syntax styling invariants', () => {
  it('covers the pinned default semantic-token styles', () => {
    const syntax = createThemeFamily().themes[0]!.style.syntax ?? {};

    // The 45 Zed 1.30.2 default names and keyword.operator for compatibility.
    expect(semanticTokenStyleNames).toHaveLength(46);
    for (const name of semanticTokenStyleNames) {
      expect(syntax[name], name).toBeDefined();
    }
  });

  it('covers the documented capture vocabulary without unsupported captures', () => {
    const { style } = createThemeFamily().themes[0]!;
    const captures = new Set(Object.keys(style.syntax ?? {}));
    const supported = new Set([
      ...documentedZedCaptures,
      ...builtInZedCaptures,
      ...officialQueryZedCaptures,
      ...semanticTokenStyleNames,
    ]);

    expect(captures).toEqual(supported);
  });

  it('normalizes every comment capture to the single approved comment color', () => {
    const { style } = createThemeFamily().themes[0]!;
    const syntax = style.syntax ?? {};

    for (const [capture, entry] of Object.entries(syntax)) {
      if (capture.startsWith('comment')) {
        expect(entry.color, capture).toBe('#7f848eff');
      }
    }
  });

  it('does not emit bold, italic, or oblique syntax styling', () => {
    const { style } = createThemeFamily().themes[0]!;
    const syntax = style.syntax ?? {};

    for (const entry of Object.values(syntax)) {
      expect(entry).not.toHaveProperty('font_style');
      expect(entry).not.toHaveProperty('font_weight');
    }
  });
});
