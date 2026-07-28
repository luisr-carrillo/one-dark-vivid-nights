import { describe, expect, it } from 'vitest';
import { oneDarkVividNights as theme, palette } from '../src/index.js';

function expectDeepFrozen(value: unknown, path: string): void {
  expect(Object.isFrozen(value), `${path} must be frozen`).toBe(true);
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      expectDeepFrozen(child, `${path}.${key}`);
    }
  }
}

describe('deep immutability', () => {
  it('freezes the theme at every nesting level', () => {
    expectDeepFrozen(theme, 'theme');
  });

  it('freezes the palette', () => {
    expectDeepFrozen(palette, 'palette');
  });

  it('rejects mutation of a top-level role', () => {
    const mutable = theme.syntax as { comment: string };
    expect(() => {
      mutable.comment = '#000000';
    }).toThrow(TypeError);
    expect(theme.syntax.comment).toBe('#7f848e');
  });

  it('rejects mutation of a nested ANSI color', () => {
    const mutable = theme.terminal.ansi as { red: string };
    expect(() => {
      mutable.red = '#000000';
    }).toThrow(TypeError);
    expect(theme.terminal.ansi.red).toBe('#e05561');
  });

  it('rejects adding new roles', () => {
    const mutable = theme.surfaces as Record<string, unknown>;
    expect(() => {
      mutable.extra = '#000000';
    }).toThrow(TypeError);
    expect('extra' in theme.surfaces).toBe(false);
  });
});
