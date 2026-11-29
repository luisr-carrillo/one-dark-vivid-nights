import { describe, expect, it } from 'vitest';
import {
  documentedWorkbenchColorIds,
  transparencyRequiredColorIds,
  workbenchColorIds,
} from '../src/color-id-registry.ts';
import { workbenchColorExceptions } from '../src/workbench-exceptions.ts';
import { workbenchColors } from '../src/workbench.ts';

const SUPPORTED_IDS = new Set(workbenchColorIds);

describe('workbench color ID support', () => {
  it('vendors a non-empty registry without duplicate IDs', () => {
    expect(SUPPORTED_IDS.size).toBeGreaterThan(0);
    expect(SUPPORTED_IDS.size).toBe(workbenchColorIds.length);
  });

  it('emits only known IDs from the pinned documentation and VS Code registry', () => {
    for (const id of Object.keys(workbenchColors)) {
      expect(SUPPORTED_IDS.has(id), `unsupported workbench color ID: ${id}`).toBe(true);
    }
  });

  it('assigns or explicitly exempts every key without overlap', () => {
    for (const [id, reason] of Object.entries(workbenchColorExceptions)) {
      expect(SUPPORTED_IDS.has(id), `unknown workbench exception: ${id}`).toBe(true);
      expect(reason.trim(), `missing justification: ${id}`).not.toBe('');
      expect(Object.hasOwn(workbenchColors, id), `exception is also emitted: ${id}`).toBe(false);
    }
    const unclassified = workbenchColorIds.filter(
      (id) => !Object.hasOwn(workbenchColors, id) && !Object.hasOwn(workbenchColorExceptions, id),
    );
    expect(unclassified).toEqual([]);
  });

  it('respects registrations that require a non-opaque color', () => {
    for (const id of transparencyRequiredColorIds) {
      expect(SUPPORTED_IDS.has(id), `unknown transparency requirement: ${id}`).toBe(true);
      if (Object.hasOwn(workbenchColorExceptions, id)) continue;
      const value = workbenchColors[id];
      expect(value, `${id} requires an alpha channel`).toMatch(/^#[\da-f]{8}$/i);
      expect(value?.slice(-2).toLowerCase(), `${id} must be translucent`).not.toBe('ff');
    }
  });

  it('explicitly covers modern UI surfaces and controls', () => {
    const modernIds = documentedWorkbenchColorIds.filter(
      (id) => id.startsWith('modern') || id.startsWith('surface.') || id === 'editor.border',
    );
    expect(modernIds).toHaveLength(29);
    for (const id of modernIds) {
      expect(workbenchColors[id], `missing modern UI color: ${id}`).toBeDefined();
    }
  });
});
