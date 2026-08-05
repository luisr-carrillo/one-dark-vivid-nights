import { describe, expect, it } from 'vitest';
import { createThemeDocument } from '../src/theme-document.ts';
import {
  assertThemeDocument,
  OPEN_CODE_SCHEMA_URL,
  phaseOneThemeKeys,
  stableThemeKeys,
} from '../src/theme-contract.ts';

describe('OpenCode theme contract', () => {
  it('pins the exact 50-key OpenCode 1.18.9 stable vocabulary', () => {
    expect(stableThemeKeys).toHaveLength(50);
    expect(new Set(stableThemeKeys)).toHaveLength(50);
    expect(stableThemeKeys).not.toContain('selectedListItemText');
    expect(stableThemeKeys).not.toContain('backgroundMenu');
    expect(stableThemeKeys).not.toContain('thinkingOpacity');
  });

  it('requires exactly the complete stable vocabulary in the generated document', () => {
    const document = createThemeDocument();

    expect(document.$schema).toBe(OPEN_CODE_SCHEMA_URL);
    expect(phaseOneThemeKeys).toHaveLength(15);
    expect(Object.keys(document.theme).slice(0, phaseOneThemeKeys.length)).toEqual(
      phaseOneThemeKeys,
    );
    expect(Object.keys(document.theme)).toEqual(stableThemeKeys);
    expect(Object.keys(document.theme)).toHaveLength(50);
    assertThemeDocument(document);
  });

  it('rejects unknown root and theme properties', () => {
    const document = structuredClone(createThemeDocument()) as unknown as Record<string, unknown>;
    document.unapproved = true;
    expect(() => assertThemeDocument(document)).toThrow('unsupported properties');

    const withUnknownThemeKey = structuredClone(createThemeDocument()) as {
      theme: Record<string, unknown>;
    };
    withUnknownThemeKey.theme.backgroundMenu = 'background';
    expect(() => assertThemeDocument(withUnknownThemeKey)).toThrow('must exactly match');
  });

  it('rejects a missing stable key from the complete vocabulary', () => {
    const document = createThemeDocument();
    const { syntaxPunctuation: _missingKey, ...incompleteTheme } = document.theme;

    expect(() => assertThemeDocument({ ...document, theme: incompleteTheme })).toThrow(
      'must exactly match',
    );
  });

  it('rejects variants, ANSI values, raw colors, and unresolved references', () => {
    const cases: readonly [string, unknown][] = [
      [
        'dark/light variant',
        {
          ...createThemeDocument(),
          theme: { ...createThemeDocument().theme, primary: { dark: 'primary', light: 'primary' } },
        },
      ],
      [
        'ANSI index',
        { ...createThemeDocument(), theme: { ...createThemeDocument().theme, primary: 12 } },
      ],
      [
        'raw theme color',
        {
          ...createThemeDocument(),
          theme: { ...createThemeDocument().theme, primary: '#61AFEF' },
        },
      ],
      [
        'undefined reference',
        {
          ...createThemeDocument(),
          theme: { ...createThemeDocument().theme, primary: 'unresolved' },
        },
      ],
    ];

    for (const [description, document] of cases) {
      expect(() => assertThemeDocument(document), description).toThrow();
    }
  });

  it('rejects unresolved and circular definition references', () => {
    const document = createThemeDocument();
    const unresolved = {
      ...document,
      defs: { ...document.defs, alias: 'missing' },
    };
    const circular = {
      ...document,
      defs: { ...document.defs, first: 'second', second: 'first' },
    };

    expect(() => assertThemeDocument(unresolved)).toThrow('undefined definition');
    expect(() => assertThemeDocument(circular)).toThrow('Circular definition reference');
  });
});
