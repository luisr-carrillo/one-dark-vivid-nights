import { oneDarkVividNights as theme, zincWorkbench } from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import { renderAppTheme, renderTerminalTheme } from '../src/generated.ts';
import { appTokens } from '../src/tokens.ts';
import { verifyOrca } from '../src/verify-orca.ts';

describe('Orca plugin', () => {
  it('satisfies the pinned offline contract and generated file checks', () => {
    expect(() => verifyOrca()).not.toThrow();
    expect(Buffer.byteLength(renderAppTheme())).toBeLessThanOrEqual(16 * 1024);
  });

  it('uses the shared Zinc surfaces and terminal palette', () => {
    const terminal = JSON.parse(renderTerminalTheme()).terminal;
    expect(appTokens['--editor-surface']).toBe(zincWorkbench.surfaces.canvas);
    expect(appTokens['--sidebar']).toBe(zincWorkbench.surfaces.workbench);
    expect(appTokens['--worktree-sidebar']).toBe(zincWorkbench.surfaces.workbench);
    expect(zincWorkbench.surfaces.workbench).toBe('#0c0c0e');
    expect(zincWorkbench.surfaces.canvas).toBe('#000000');
    expect(terminal.background).toBe(zincWorkbench.surfaces.canvas);
    expect(terminal.cursor).toBe(theme.terminal.cursor);
    expect(terminal.selectionBackground).toBe('#202224');
    expect(terminal).not.toHaveProperty('selectionForeground');
    for (const [color, value] of Object.entries(theme.terminal.ansi)) {
      expect(terminal[color]).toBe(value);
    }
  });

  it('uses the shared syntax foreground for code Monaco leaves unclassified', () => {
    expect(appTokens['--foreground']).toBe(theme.syntax.foreground);
  });
});
