import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { assertGeneratedThemeCurrent } from '../src/check-generated.ts';
import { renderGeneratedTheme } from '../src/generated.ts';
import { THEME_FILE_NAME } from '../src/theme-file.ts';

const temporaryDirectories: string[] = [];

function temporaryThemeDirectory(): string {
  const directory = mkdtempSync(join(tmpdir(), 'one-dark-vivid-nights-zed-test-'));
  temporaryDirectories.push(directory);
  return directory;
}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('assertGeneratedThemeCurrent', () => {
  it('accepts a current generated file', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    writeFileSync(target, renderGeneratedTheme());

    expect(() => assertGeneratedThemeCurrent(target)).not.toThrow();
  });

  it('rejects a missing generated file', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Missing generated theme');
  });

  it('rejects a stale generated file', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    writeFileSync(target, '{}');

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Generated theme is stale');
  });

  it('rejects a directory at the generated file path', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    mkdirSync(target);

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Generated theme path is not a file');
  });

  it('rejects unexpected directory entries', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    writeFileSync(target, renderGeneratedTheme());
    writeFileSync(join(directory, 'unexpected.json'), '{}');

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Unexpected generated theme entries');
  });

  it('rejects malformed JSON', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    writeFileSync(target, '{');

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Generated theme file is malformed');
  });
});
