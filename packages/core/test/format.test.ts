import { describe, expect, it } from 'vitest';
import { collectLeaves, isHexColor, oneDarkVividNights as theme, palette } from '../src/index.js';

const HEX_RGB = /^#[0-9a-f]{6}$/;
const HEX_RGBA = /^#[0-9a-f]{8}$/;
const METADATA_PATHS = new Set(['name', 'appearance']);

function colorLeaves(value: unknown) {
  return collectLeaves(value).filter((leaf) => !METADATA_PATHS.has(leaf.path));
}

describe('color formats', () => {
  it('every theme color is normalized hexadecimal RGB or RGBA', () => {
    for (const leaf of colorLeaves(theme)) {
      expect(
        isHexColor(leaf.value),
        `${leaf.path} must use #RRGGBB or #RRGGBBAA, got ${String(leaf.value)}`,
      ).toBe(true);
    }
  });

  it('every palette entry is normalized hexadecimal RGB or RGBA', () => {
    for (const leaf of collectLeaves(palette)) {
      expect(isHexColor(leaf.value), `${leaf.path} must be a valid color`).toBe(true);
    }
  });

  it('alpha-bearing colors retain explicit opacity', () => {
    const alphaLeaves = colorLeaves(theme).filter(
      (leaf) => typeof leaf.value === 'string' && HEX_RGBA.test(leaf.value),
    );
    expect(alphaLeaves.length).toBeGreaterThan(0);
    for (const leaf of colorLeaves(theme)) {
      const isRgb = typeof leaf.value === 'string' && HEX_RGB.test(leaf.value);
      const isRgba = typeof leaf.value === 'string' && HEX_RGBA.test(leaf.value);
      expect(isRgb || isRgba, `${leaf.path} must be RGB or RGBA`).toBe(true);
    }
  });
});
