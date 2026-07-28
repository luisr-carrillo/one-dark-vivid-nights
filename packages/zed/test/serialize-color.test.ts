import { describe, expect, it } from 'vitest';
import { toZedColor } from '../src/serialize-color.ts';

describe('toZedColor', () => {
  it('appends ff to opaque core colors', () => {
    expect(toZedColor('#080909')).toBe('#080909ff');
  });

  it('preserves alpha-bearing core colors', () => {
    expect(toZedColor('#67769660')).toBe('#67769660');
  });

  it('rejects non-hex values', () => {
    expect(() => toZedColor('not-a-color' as '#not-a-color')).toThrow('Invalid core color value');
  });

  it('rejects invalid hex values', () => {
    expect(() => toZedColor('#fff')).toThrow('Invalid core color value');
    expect(() => toZedColor('#notvalid')).toThrow('Invalid core color value');
  });
});
