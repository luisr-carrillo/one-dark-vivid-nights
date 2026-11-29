import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  collectLeaves,
  isHexColor,
  oneDarkVividNights as theme,
  palette,
  zincWorkbench,
} from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import { workbenchColors } from '../src/workbench.ts';

const SRC_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');
const HEX_LITERAL = /#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?\b/;

function coreValues(): Set<string> {
  const values = new Set<string>();
  for (const leaf of [
    ...collectLeaves(theme),
    ...collectLeaves(palette),
    ...collectLeaves(zincWorkbench),
  ]) {
    if (typeof leaf.value === 'string' && isHexColor(leaf.value)) {
      values.add(leaf.value);
    }
  }
  return values;
}

describe('complete color resolution', () => {
  it('resolves every emitted color through the core contract', () => {
    const values = coreValues();
    for (const [id, color] of Object.entries(workbenchColors)) {
      expect(isHexColor(color), `${id} must be a valid color, got ${color}`).toBe(true);
      expect(values.has(color), `${id} must resolve to a core value, got ${color}`).toBe(true);
    }
  });
});

describe('no parallel raw-color palette', () => {
  it('contains no hex color literal in adapter source', () => {
    const files = readdirSync(SRC_DIR)
      .filter((name) => name.endsWith('.ts'))
      .map((name) => join(SRC_DIR, name));
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const source = readFileSync(file, 'utf8');
      expect(HEX_LITERAL.test(source), `${file} must not contain raw color literals`).toBe(false);
    }
  });
});
