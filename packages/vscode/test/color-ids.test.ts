import { describe, expect, it } from 'vitest';
import { workbenchColorIds } from '../src/color-id-registry.ts';
import { workbenchColors } from '../src/workbench.ts';

const SUPPORTED_IDS = new Set(workbenchColorIds);

describe('workbench color ID support', () => {
  it('vendors a non-empty registry', () => {
    expect(workbenchColorIds.length).toBeGreaterThan(0);
  });

  it('emits only IDs supported by the recorded VS Code floor', () => {
    for (const id of Object.keys(workbenchColors)) {
      expect(SUPPORTED_IDS.has(id), `unsupported workbench color ID: ${id}`).toBe(true);
    }
  });
});
