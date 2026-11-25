import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  collectLeaves,
  isHexColor,
  oneDarkVividNights as theme,
  palette,
} from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import { syntaxConcepts } from '../src/concepts.ts';
import { semanticTokenColors } from '../src/semantic.ts';
import { nightFlatTextMateRules } from '../src/textmate-night-flat.ts';
import { primaryLanguageTextMateRules } from '../src/textmate-primary.ts';
import { createThemeDocument } from '../src/theme-document.ts';

const FIXTURES_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  '..',
  'fixtures',
  'syntax',
);
const MATRIX_FINGERPRINT = 'ef97acf4d2bd6bd0d64d71574d5928107d7261e8b2497f1a7ae4ded4826b63ef';

function scopesOf(scope: string | readonly string[]): readonly string[] {
  return typeof scope === 'string' ? scope.split(',').map((value) => value.trim()) : scope;
}

function coreColors(): Set<string> {
  return new Set(
    [...collectLeaves(theme), ...collectLeaves(palette)]
      .map((leaf) => leaf.value)
      .filter((value): value is string => typeof value === 'string' && isHexColor(value)),
  );
}

describe('reviewed Night Flat/Vivid compatibility matrix', () => {
  const document = createThemeDocument();

  it('enables semantic highlighting with the complete ordered TextMate matrix', () => {
    const compatibilityScopes = new Set(
      nightFlatTextMateRules.flatMap((rule) => scopesOf(rule.scope)),
    );
    expect(document.semanticHighlighting).toBe(true);
    expect(nightFlatTextMateRules).toHaveLength(272);
    expect(compatibilityScopes.size).toBe(438);
    expect(document.tokenColors).toEqual([
      ...nightFlatTextMateRules,
      ...primaryLanguageTextMateRules,
    ]);
    expect(Object.keys(document.semanticTokenColors)).toHaveLength(10);
  });

  it('preserves exact selector order and role assignment', () => {
    const digest = createHash('sha256')
      .update(JSON.stringify(nightFlatTextMateRules))
      .digest('hex');
    expect(digest).toBe(MATRIX_FINGERPRINT);
  });

  it('covers every requested primary language with focused core-backed refinements', () => {
    const rules = new Map(
      primaryLanguageTextMateRules.map((rule) => [rule.name, rule.settings.foreground]),
    );
    expect(rules.get('javascript-readwrite-variables')).toBe(theme.syntax.variable);
    expect(rules.get('scss-properties')).toBe(theme.syntax.operator);
    expect(rules.get('toml-properties')).toBe(theme.syntax.property);
    expect(rules.get('yaml-properties')).toBe(theme.syntax.property);
    expect(rules.get('vue-tags')).toBe(theme.syntax.variable);
    expect(rules.get('xml-tags')).toBe(theme.syntax.variable);
  });

  it('covers recent git commit and wordlike C++ scopes', () => {
    const scopes = new Map(
      primaryLanguageTextMateRules.flatMap((rule) =>
        scopesOf(rule.scope).map((scope) => [scope, rule.settings.foreground] as const),
      ),
    );
    expect(scopes.get('invalid.deprecated.line-too-long.git-commit')).toBe(theme.syntax.variable);
    expect(scopes.get('invalid.illegal.line-too-long.git-commit')).toBe(theme.syntax.variable);
    expect(scopes.get('markup.changed.git-commit')).toBe(theme.syntax.type);
    expect(scopes.get('markup.inserted.git-commit')).toBe(theme.syntax.string);
    expect(scopes.get('markup.deleted.git-commit')).toBe(theme.syntax.variable);
    expect(scopes.get('keyword.operator.wordlike')).toBe(theme.syntax.keyword);
    expect(scopes.get('keyword.operator.wordlike keyword.operator')).toBe(theme.syntax.keyword);
  });

  it('retains representative old Vivid relationships across language families', () => {
    const foregroundFor = (scope: string) =>
      document.tokenColors.find((rule) => scopesOf(rule.scope).includes(scope))?.settings
        .foreground;

    expect(foregroundFor('variable.other.readwrite')).toBe(theme.syntax.variable);
    expect(foregroundFor('variable.other.constant')).toBe(theme.syntax.type);
    expect(foregroundFor('variable.parameter.function')).toBe(theme.syntax.foreground);
    expect(foregroundFor('entity.name.function')).toBe(theme.syntax.function);
    expect(foregroundFor('entity.name.type.class')).toBe(theme.syntax.type);
    expect(foregroundFor('keyword.operator.expression.import')).toBe(theme.syntax.function);
    expect(foregroundFor('meta.template.expression')).toBe(theme.syntax.foreground);
    expect(foregroundFor('punctuation.definition.template-expression.begin')).toBe(
      theme.syntax.keyword,
    );
    expect(foregroundFor('entity.name.tag')).toBe(theme.syntax.variable);
    expect(foregroundFor('entity.other.attribute-name')).toBe(theme.syntax.constant);
    expect(foregroundFor('support.type.property-name.json')).toBe(theme.syntax.property);
    expect(foregroundFor('support.type.vendored.property-name.css')).toBe(theme.syntax.operator);
    expect(foregroundFor('markup.heading')).toBe(theme.syntax.variable);
    expect(foregroundFor('markup.underline.link.markdown')).toBe(theme.syntax.keyword);
    expect(foregroundFor('markup.inline.raw.string.markdown')).toBe(theme.syntax.string);
  });
});

describe('syntax styling invariants', () => {
  const document = createThemeDocument();

  it('normalizes every comment scope to the single approved comment color', () => {
    for (const rule of document.tokenColors) {
      if (scopesOf(rule.scope).some((scope) => scope.includes('comment'))) {
        expect(rule.settings.foreground, rule.name).toBe('#7f848e');
      }
    }
  });

  it('prohibits bold and italic and permits underline only for markup underline', () => {
    const underlined = [];
    for (const rule of document.tokenColors) {
      const fontStyle = rule.settings.fontStyle ?? '';
      expect(fontStyle).not.toMatch(/bold|italic/i);
      if (fontStyle.includes('underline')) underlined.push(rule);
    }
    expect(underlined).toHaveLength(1);
    expect(underlined[0]?.name).toBe('Underline');
    expect(underlined[0]?.scope).toBe('markup.underline');
  });

  it('resolves every foreground through the core contract', () => {
    const colors = coreColors();
    for (const rule of document.tokenColors) {
      if (rule.settings.foreground !== undefined) {
        expect(colors.has(rule.settings.foreground), `${rule.name} must use a core color`).toBe(
          true,
        );
      }
    }
    for (const [selector, color] of Object.entries(document.semanticTokenColors)) {
      expect(colors.has(color), `${selector} must use a core color`).toBe(true);
    }
  });

  it('uses the narrow reviewed semantic overrides without broad editor recoloring', () => {
    expect(semanticTokenColors).toEqual({
      'annotation:dart': theme.syntax.constant,
      enumMember: theme.syntax.enumMember,
      macro: theme.syntax.constant,
      memberOperatorOverload: theme.syntax.keyword,
      'parameter.label:dart': theme.syntax.foreground,
      'property:dart': theme.syntax.constant,
      tomlArrayKey: theme.syntax.type,
      'variable:dart': theme.syntax.constant,
      'variable.constant': theme.syntax.constant,
      'variable.defaultLibrary': theme.syntax.type,
    });
  });
});

describe('fixture concept matrix', () => {
  it('provides every supported fixture', () => {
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

  it('associates each marker with an available core syntax role', () => {
    for (const concept of syntaxConcepts) {
      const fixture = readFileSync(join(FIXTURES_DIR, concept.fixture), 'utf8');
      expect(fixture, `${concept.fixture} must contain ${concept.marker}`).toContain(
        concept.marker,
      );
      expect(theme.syntax[concept.role], `${concept.role} must be available`).toBeDefined();
    }
  });
});
