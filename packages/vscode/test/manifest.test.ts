import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const PACKAGE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(PACKAGE_DIR, 'package.json'), 'utf8')) as Record<
  string,
  unknown
>;

describe('extension manifest invariants', () => {
  it('uses the recorded local extension identifier', () => {
    expect(manifest.name).toBe('one-dark-vivid-nights');
    expect(manifest.publisher).toBe('luisr-carrillo');
  });

  it('records the current release version', () => {
    expect(manifest.version).toBe('0.3.0');
  });

  it('records the minimum supported VS Code version', () => {
    expect((manifest.engines as Record<string, string>).vscode).toBe('^1.85.0');
  });

  it('contributes exactly the base and OLED vs-dark themes', () => {
    const contributes = manifest.contributes as { themes: Array<Record<string, unknown>> };
    expect(contributes.themes).toHaveLength(2);
    expect(contributes.themes[0]).toEqual({
      label: 'One Dark Vivid Nights',
      uiTheme: 'vs-dark',
      path: './themes/one-dark-vivid-nights-color-theme.json',
    });
    expect(contributes.themes[1]).toEqual({
      label: 'One Dark Vivid Nights OLED',
      uiTheme: 'vs-dark',
      path: './themes/one-dark-vivid-nights-oled-color-theme.json',
    });
  });

  it('points at a tracked theme file that exists', () => {
    const contributes = manifest.contributes as { themes: Array<{ path: string }> };
    for (const theme of contributes.themes) {
      const themePath = join(PACKAGE_DIR, theme.path);
      expect(() => readFileSync(themePath, 'utf8')).not.toThrow();
    }
  });

  it('has no activation code, commands, settings, or other contributions', () => {
    expect(manifest.main).toBeUndefined();
    expect(manifest.browser).toBeUndefined();
    expect(manifest.activationEvents).toBeUndefined();
    const contributes = manifest.contributes as Record<string, unknown>;
    expect(Object.keys(contributes)).toEqual(['themes']);
  });

  it('has no runtime dependencies', () => {
    expect(manifest.dependencies).toBeUndefined();
  });
});
