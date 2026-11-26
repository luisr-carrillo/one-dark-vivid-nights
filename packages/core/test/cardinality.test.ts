import { describe, expect, it } from 'vitest';
import * as core from '../src/index.js';

const RETIRED_COMMENT_SHADE = '#777e89';

describe('color-only themes', () => {
  it('exports exactly the base and OLED theme definitions', () => {
    const themes = Object.values(core).filter(
      (value) =>
        value !== null && typeof value === 'object' && 'appearance' in value && 'name' in value,
    );
    expect(themes).toHaveLength(2);
    expect(themes).toContain(core.oneDarkVividNights);
    expect(themes).toContain(core.oneDarkVividNightsOled);
  });

  it('names the one theme One Dark Vivid Nights with dark appearance', () => {
    expect(core.oneDarkVividNights.name).toBe('One Dark Vivid Nights');
    expect(core.oneDarkVividNights.appearance).toBe('dark');
  });

  it('resolves every comment concept to the single comment color', () => {
    const commentLeaves = core
      .collectLeaves(core.oneDarkVividNights)
      .filter((leaf) => leaf.path.toLowerCase().includes('comment'));
    expect(commentLeaves.length).toBeGreaterThan(0);
    for (const leaf of commentLeaves) {
      expect(leaf.value, `${leaf.path} must use the one comment color`).toBe('#7f848e');
    }
  });

  it('does not define the retired second comment shade anywhere', () => {
    for (const leaf of core.collectLeaves(core.oneDarkVividNights)) {
      expect(leaf.value).not.toBe(RETIRED_COMMENT_SHADE);
    }
    for (const leaf of core.collectLeaves(core.palette)) {
      expect(leaf.value).not.toBe(RETIRED_COMMENT_SHADE);
    }
  });

  it('contains no styling directives or variant configuration', () => {
    const stylePattern = /bold|italic|variant|fontStyle/i;
    for (const leaf of core.collectLeaves(core.oneDarkVividNights)) {
      const key = leaf.path.split('.').at(-1) ?? leaf.path;
      expect(stylePattern.test(key), `unexpected directive at ${leaf.path}`).toBe(false);
      if (typeof leaf.value === 'string') {
        expect(stylePattern.test(leaf.value), `unexpected directive at ${leaf.path}`).toBe(false);
      }
    }
  });
});
