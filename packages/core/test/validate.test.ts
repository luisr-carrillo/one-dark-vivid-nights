import { describe, expect, it } from 'vitest';
import { assertValidTheme, oneDarkVividNights as theme, validateTheme } from '../src/index.js';

function themed(overrides: Record<string, unknown>): Record<string, unknown> {
  return JSON.parse(JSON.stringify({ ...theme, ...overrides })) as Record<string, unknown>;
}

describe('theme validation', () => {
  it('accepts the canonical theme', () => {
    expect(validateTheme(theme)).toEqual([]);
    expect(() => assertValidTheme(theme)).not.toThrow();
  });

  it('rejects a malformed color', () => {
    const candidate = themed({ syntax: { ...theme.syntax, comment: 'blue' } });
    const issues = validateTheme(candidate);
    expect(issues.some((issue) => issue.path === 'syntax.comment')).toBe(true);
  });

  it('rejects a color with uppercase or non-normalized notation', () => {
    const candidate = themed({ syntax: { ...theme.syntax, keyword: '#D55FDE' } });
    const issues = validateTheme(candidate);
    expect(issues.some((issue) => issue.path === 'syntax.keyword')).toBe(true);
  });

  it('rejects a second comment color', () => {
    const candidate = themed({
      syntax: { ...theme.syntax, commentMuted: '#777e89' },
    });
    const issues = validateTheme(candidate);
    expect(
      issues.some(
        (issue) => issue.path === 'syntax.commentMuted' && issue.message.includes('#7f848e'),
      ),
    ).toBe(true);
  });

  it('rejects styling directives', () => {
    const candidate = themed({
      syntax: { ...theme.syntax, keywordBold: '#d55fde' },
    });
    const issues = validateTheme(candidate);
    expect(issues.some((issue) => issue.message.includes('style directives'))).toBe(true);
  });

  it('rejects a wrong theme name or appearance', () => {
    expect(validateTheme(themed({ name: 'Other' })).length).toBeGreaterThan(0);
    expect(validateTheme(themed({ appearance: 'light' })).length).toBeGreaterThan(0);
  });

  it('throws with details when asserting an invalid theme', () => {
    const candidate = themed({ surfaces: { ...theme.surfaces, chrome: 'oops' } });
    expect(() => assertValidTheme(candidate)).toThrow(/surfaces\.chrome/);
  });
});
