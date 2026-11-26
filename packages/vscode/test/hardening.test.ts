import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { zipSync } from 'fflate';
import { afterEach, describe, expect, it } from 'vitest';
import { assertGeneratedThemeCurrent, renderGeneratedTheme } from '../src/generated.ts';
import { OLED_THEME_FILE_NAME, THEME_FILE_NAME } from '../src/theme-file.ts';
import { expectedVsixEntries, inspectVsix } from '../src/vsix.ts';

const temporaryDirectories: string[] = [];

function temporaryPath(fileName: string): string {
  const directory = mkdtempSync(join(tmpdir(), 'one-dark-vivid-nights-test-'));
  temporaryDirectories.push(directory);
  return join(directory, fileName);
}

function writeVsix(entries: readonly string[]): string {
  const archivePath = temporaryPath('test.vsix');
  const files = Object.fromEntries(entries.map((entry) => [entry, new Uint8Array()]));
  writeFileSync(archivePath, zipSync(files));
  return archivePath;
}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('hardening contracts', () => {
  it('accepts both tracked generated theme artifacts', () => {
    expect(() => assertGeneratedThemeCurrent()).not.toThrow();
  });

  it('rejects missing, stale, and unexpected generated theme artifacts', () => {
    const missingTheme = temporaryPath(THEME_FILE_NAME);
    expect(() => assertGeneratedThemeCurrent(missingTheme)).toThrow('Missing generated theme');

    const staleTheme = temporaryPath(THEME_FILE_NAME);
    writeFileSync(staleTheme, '{}');
    expect(() => assertGeneratedThemeCurrent(staleTheme)).toThrow('Generated theme is stale');

    const unexpectedTheme = temporaryPath(THEME_FILE_NAME);
    writeFileSync(unexpectedTheme, renderGeneratedTheme());
    writeFileSync(join(dirname(unexpectedTheme), 'unexpected.json'), '{}');
    expect(() => assertGeneratedThemeCurrent(unexpectedTheme)).toThrow(
      'Unexpected generated theme entries',
    );

    const missingOled = temporaryPath(THEME_FILE_NAME);
    writeFileSync(missingOled, renderGeneratedTheme());
    expect(() => assertGeneratedThemeCurrent(missingOled)).toThrow('Missing generated theme');
    writeFileSync(join(dirname(missingOled), OLED_THEME_FILE_NAME), '{}');
    expect(() => assertGeneratedThemeCurrent(missingOled)).toThrow('Generated theme is stale');
    writeFileSync(join(dirname(missingOled), OLED_THEME_FILE_NAME), renderGeneratedTheme('oled'));
    expect(() => assertGeneratedThemeCurrent(missingOled)).not.toThrow();
  });

  it('derives the runtime allowlist from both manifest theme contributions', () => {
    expect(expectedVsixEntries()).toEqual(
      new Set([
        '[Content_Types].xml',
        'extension.vsixmanifest',
        'extension/package.json',
        'extension/LICENSE.txt',
        'extension/NOTICE.md',
        'extension/readme.md',
        'extension/themes/one-dark-vivid-nights-color-theme.json',
        'extension/themes/one-dark-vivid-nights-oled-color-theme.json',
      ]),
    );
  });

  it('rejects missing and unexpected VSIX runtime entries', () => {
    const expected = [...expectedVsixEntries()];
    const missingArchive = writeVsix(expected.slice(1));
    expect(() => inspectVsix(missingArchive)).toThrow(
      'missing: [Content_Types].xml; unexpected: none',
    );

    const unexpectedArchive = writeVsix([...expected, 'extension/src/generate.ts']);
    expect(() => inspectVsix(unexpectedArchive)).toThrow(
      'missing: none; unexpected: extension/src/generate.ts',
    );
  });
});
