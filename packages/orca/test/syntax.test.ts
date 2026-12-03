import { oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import {
  nightFlatTextMateRules,
  primaryLanguageTextMateRules,
  type TextMateRule,
} from '@one-dark-vivid-nights/textmate';
import { INITIAL, Registry } from '@shikijs/vscode-textmate';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { loadWASM, OnigScanner, OnigString } from 'vscode-oniguruma';
import { createSyntaxRules } from '../src/syntax.ts';

type Rule = Pick<TextMateRule, 'scope' | 'settings'>;
const original = [...nightFlatTextMateRules, ...primaryLanguageTextMateRules];
const adjustedOriginal: readonly Rule[] = [
  ...original,
  { scope: 'support.type.property-name', settings: { foreground: theme.syntax.property } },
];

function selectors(rule: Rule): string[] {
  const scopes = typeof rule.scope === 'string' ? [rule.scope] : rule.scope;
  return scopes
    .flatMap((scope) => scope.split(','))
    .map((scope) => scope.trim())
    .filter(Boolean);
}

function within(scope: string, selector: string): boolean {
  return scope === selector || scope.startsWith(selector + '.');
}

/** Models Orca's independent longest-selector and later-rule precedence for each property. */
function resolveScope(rules: readonly Rule[], scope: string): Record<string, string> {
  const matches: Record<string, { depth: number; value: string }> = {};
  for (const rule of rules) {
    for (const selector of selectors(rule)) {
      if (/\s/.test(selector) || !within(scope, selector)) continue;
      const depth = selector.split('.').length;
      for (const key of ['foreground', 'fontStyle'] as const) {
        const value = rule.settings[key];
        if (value !== undefined && depth >= (matches[key]?.depth ?? 0)) {
          matches[key] = { depth, value };
        }
      }
    }
  }
  return Object.fromEntries(Object.entries(matches).map(([key, value]) => [key, value.value]));
}

/**
 * Relevant Monaco aliases from Orca 1.4.281's plugin-monaco-token-rules.ts.
 * Orca appends these after the direct scope rules, so equal-depth aliases win.
 */
const monacoScopes: Readonly<Record<string, string>> = {
  comment: 'comment',
  string: 'string',
  'string.key': 'support.type.property-name',
  'string.key.json': 'support.type.property-name',
  'string.value.json': 'string',
  'string.yaml': 'string',
  regexp: 'string.regexp',
  number: 'constant.numeric',
  constant: 'constant',
  keyword: 'keyword',
  'keyword.json': 'constant.language',
  delimiter: 'punctuation',
  'delimiter.html': 'punctuation.definition.tag',
  'delimiter.xml': 'punctuation.definition.tag',
  type: 'entity.name.type',
  identifier: 'variable',
  variable: 'variable',
  tag: 'entity.name.tag',
  'attribute.name': 'entity.other.attribute-name',
  'attribute.value': 'string',
  'string.escape': 'constant.character.escape',
  key: 'support.type.property-name',
};

function resolveMonacoToken(rules: readonly Rule[], token: string): Record<string, string> {
  const scopes = [...new Set(rules.flatMap(selectors).filter((scope) => !/\s/.test(scope)))];
  const tokenRules = [
    ...scopes.map((scope) => ({ token: scope, settings: resolveScope(rules, scope) })),
    ...Object.entries(monacoScopes).map(([name, scope]) => ({
      token: name,
      settings: resolveScope(rules, scope),
    })),
  ];
  const matches: Record<string, { depth: number; value: string }> = {};
  for (const rule of tokenRules) {
    if (!within(token, rule.token)) continue;
    const depth = rule.token.split('.').length;
    for (const [key, value] of Object.entries(rule.settings)) {
      if (depth >= (matches[key]?.depth ?? 0)) matches[key] = { depth, value };
    }
  }
  return Object.fromEntries(Object.entries(matches).map(([key, value]) => [key, value.value]));
}

describe('Orca syntax', () => {
  it('preserves shared scope resolution except for the intentional property mapping', () => {
    const scopes = new Set(original.flatMap(selectors).filter((scope) => !/\s/.test(scope)));
    const compact = createSyntaxRules();
    for (const scope of scopes) {
      for (const candidate of [scope, scope + '.additional']) {
        expect(resolveScope(compact, candidate), candidate).toEqual(
          resolveScope(adjustedOriginal, candidate),
        );
      }
    }
  });

  it.each([
    ['settings.json', 'editor.tabSize', 'string.key.json', theme.syntax.property],
    ['settings.json', '2', 'number.json', theme.syntax.number],
    ['settings.json', 'true', 'keyword.json', theme.syntax.constant],
    ['settings.json', 'One Dark Vivid Nights', 'string.value.json', theme.syntax.string],
    ['settings.jsonc', 'JSONC_COMMENT', 'comment.line.json', theme.syntax.comment],
    ['settings.jsonc', 'editor.tabSize', 'string.key.json', theme.syntax.property],
    ['config.yaml', 'name', 'type.yaml', theme.syntax.property],
    ['config.yaml', 'enabled', 'type.yaml', theme.syntax.property],
    ['config.yaml', 'true', 'keyword.yaml', theme.syntax.constant],
    ['config.yaml', 'YAML_COMMENT', 'comment.yaml', theme.syntax.comment],
    ['styles.css', '.card', 'tag.css', theme.syntax.constant],
    ['styles.css', 'position', 'attribute.name.css', theme.syntax.foreground],
    ['styles.css', 'grid', 'attribute.value.css', theme.syntax.constant],
    ['styles.scss', '.card', 'tag.scss', theme.syntax.constant],
    ['styles.scss', 'color', 'attribute.name.scss', theme.syntax.foreground],
    ['styles.scss', 'display', 'attribute.name.scss', theme.syntax.foreground],
    ['styles.scss', 'grid', 'attribute.value.scss', theme.syntax.constant],
    ['styles.scss', '$accent', 'variable.decl.scss', theme.syntax.variable],
    ['index.html', 'main', 'tag.html', theme.syntax.variable],
    ['index.html', 'aria-label', 'attribute.name.html', theme.syntax.constant],
    ['document.xml', 'catalog', 'tag.xml', theme.syntax.variable],
    ['document.xml', 'XML_COMMENT', 'comment.content.xml', theme.syntax.comment],
    ['document.xml', '&amp;', 'string.escape.xml', theme.syntax.constant],
    ['document.xml', '</', 'delimiter.xml', theme.syntax.foreground],
    ['index.html', '</', 'delimiter.html', theme.syntax.foreground],
    ['component.vue', '{{', 'delimiter.curly.vue', theme.syntax.foreground],
    ['component.tsx', '(', 'delimiter.parenthesis.ts', theme.syntax.foreground],
    ['typescript.ts', '@Decorator', 'invalid.ts', theme.syntax.foreground],
    ['typescript.ts', 'UserService', 'type.identifier.ts', theme.syntax.type],
    ['typescript.ts', 'mutableVariable', 'identifier.ts', theme.syntax.variable],
    ['javascript.js', 'JAVASCRIPT_COMMENT', 'comment.js', theme.syntax.comment],
  ])('maps the observed Monaco token for %s marker %s', (fixture, marker, token, expected) => {
    const source = readFileSync(
      new URL(`../../../fixtures/syntax/${fixture}`, import.meta.url),
      'utf8',
    );
    expect(source).toContain(marker);
    expect(resolveMonacoToken(createSyntaxRules(), token).foreground).toBe(expected);
  });

  it.each(['js', 'ts'])('styles the distinct %s regular expression tokens', (language) => {
    const rules = createSyntaxRules();
    expect(resolveMonacoToken(rules, `regexp.${language}`).foreground).toBe(theme.syntax.variable);
    expect(resolveMonacoToken(rules, `regexp.escape.${language}`).foreground).toBe(
      theme.syntax.escape,
    );
    expect(resolveMonacoToken(rules, `regexp.escape.control.${language}`).foreground).toBe(
      theme.syntax.constant,
    );
  });

  it('keeps Markdown headings and quote markers in the VS Code colors', () => {
    const compact = createSyntaxRules();
    expect(compact.flatMap(selectors).every((scope) => !/\s/.test(scope))).toBe(true);
    for (const scope of [
      'entity.name.section.markdown',
      'punctuation.definition.heading.markdown',
    ]) {
      expect(resolveScope(compact, scope).foreground).toBe(theme.syntax.variable);
    }
    expect(resolveScope(compact, 'punctuation.definition.quote.begin.markdown').foreground).toBe(
      theme.syntax.comment,
    );
    expect(resolveScope(compact, 'text.html.markdown').foreground).toBe(theme.syntax.foreground);
  });

  it('tokenizes TOML keys, booleans, and values using the contributed TextMate grammar', async () => {
    const require = createRequire(import.meta.url);
    const wasm = readFileSync(require.resolve('vscode-oniguruma/release/onig.wasm'));
    await loadWASM(Uint8Array.from(wasm).buffer);
    const grammarSource = JSON.parse(
      readFileSync(new URL('../plugin/syntaxes/toml.tmLanguage.json', import.meta.url), 'utf8'),
    );
    const registry = new Registry({
      onigLib: {
        createOnigScanner: (patterns) =>
          new OnigScanner(
            patterns.map((pattern) => (typeof pattern === 'string' ? pattern : pattern.source)),
          ),
        createOnigString: (content) => new OnigString(content),
      },
      loadGrammar: (scope) => (scope === grammarSource.scopeName ? grammarSource : null),
    });
    const grammar = registry.loadGrammar('source.toml')!;
    const source = readFileSync(
      new URL('../../../fixtures/syntax/config.toml', import.meta.url),
      'utf8',
    );
    let stack = INITIAL;
    const tokens = `${source}\n[[servers]]\n`.split('\n').flatMap((line) => {
      const result = grammar.tokenizeLine(line, stack);
      stack = result.ruleStack;
      return result.tokens.map(({ startIndex, endIndex, scopes }) => ({
        text: line.slice(startIndex, endIndex),
        scope: scopes.at(-1),
      }));
    });
    registry.dispose();
    const rules = createSyntaxRules();
    // Orca projects these TextMate prefixes to its plugin syntax token legend.
    for (const [marker, scope, token, expected] of [
      ['title', 'variable.other.key.toml', 'identifier', theme.syntax.property],
      ['database', 'variable.other.key.table.toml', 'identifier', theme.syntax.property],
      ['servers', 'entity.name.type.table.array.toml', 'type', theme.syntax.type],
      ['true', 'constant.other.boolean.toml', 'constant', theme.syntax.constant],
      ['3', 'constant.numeric.integer.toml', 'number', theme.syntax.number],
      ['localhost', 'string.quoted.single.basic.line.toml', 'string', theme.syntax.string],
    ]) {
      expect(tokens).toContainEqual({ text: marker, scope });
      expect(resolveMonacoToken(rules, token!).foreground, marker).toBe(expected);
    }
  });

  it('keeps representative editor colors and link underline', () => {
    const compact = createSyntaxRules();
    expect(resolveScope(compact, 'comment').foreground).toBe(theme.syntax.comment);
    expect(resolveScope(compact, 'string').foreground).toBe(theme.syntax.string);
    expect(resolveScope(compact, 'constant.numeric').foreground).toBe(theme.syntax.number);
    expect(resolveScope(compact, 'entity.name.function').foreground).toBe(theme.syntax.function);
    expect(resolveScope(compact, 'markup.underline.link').fontStyle).toBe('underline');
  });
});
