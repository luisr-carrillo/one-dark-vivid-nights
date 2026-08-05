import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { assertGeneratedThemeCurrent } from '../src/check-generated.ts';
import { renderGeneratedTheme } from '../src/generated.ts';
import { createThemeDocument } from '../src/theme-document.ts';
import { THEME_FILE_NAME } from '../src/theme-file.ts';

const temporaryDirectories: string[] = [];

function temporaryThemeDirectory(): string {
  const directory = mkdtempSync(join(tmpdir(), 'one-dark-vivid-nights-opencode-test-'));
  temporaryDirectories.push(directory);
  return directory;
}

function writeDocument(directory: string, document: unknown): string {
  const target = join(directory, THEME_FILE_NAME);
  writeFileSync(target, `${JSON.stringify(document, null, 2)}\n`);
  return target;
}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('assertGeneratedThemeCurrent', () => {
  it('accepts the current artifact in an isolated output directory', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    writeFileSync(target, renderGeneratedTheme());

    expect(() => assertGeneratedThemeCurrent(target)).not.toThrow();
  });

  it('rejects a missing generated artifact', () => {
    const directory = temporaryThemeDirectory();

    expect(() => assertGeneratedThemeCurrent(join(directory, THEME_FILE_NAME))).toThrow(
      'Missing generated theme',
    );
  });

  it('rejects a non-file generated artifact path', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    mkdirSync(target);

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Generated theme path is not a file');
  });

  it('rejects malformed JSON', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    writeFileSync(target, '{');

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Generated theme file is malformed');
  });

  it('rejects a valid but stale artifact', () => {
    const directory = temporaryThemeDirectory();
    const target = join(directory, THEME_FILE_NAME);
    writeFileSync(target, `${renderGeneratedTheme()}\n`);

    expect(() => assertGeneratedThemeCurrent(target)).toThrow('Generated theme is stale');
  });

  it.each(['unexpected.json', 'unexpected-directory'])(
    'rejects unexpected output %s',
    (unexpectedEntry) => {
      const directory = temporaryThemeDirectory();
      const target = join(directory, THEME_FILE_NAME);
      writeFileSync(target, renderGeneratedTheme());
      const unexpectedPath = join(directory, unexpectedEntry);
      if (unexpectedEntry.endsWith('.json')) {
        writeFileSync(unexpectedPath, '{}');
      } else {
        mkdirSync(unexpectedPath);
      }

      expect(() => assertGeneratedThemeCurrent(target)).toThrow(
        'Unexpected generated theme entries',
      );
    },
  );

  it('rejects an unsupported theme key', () => {
    const directory = temporaryThemeDirectory();
    const document = structuredClone(createThemeDocument()) as {
      theme: Record<string, unknown>;
    };
    document.theme.backgroundMenu = 'background';

    expect(() => assertGeneratedThemeCurrent(writeDocument(directory, document))).toThrow(
      'must exactly match',
    );
  });

  it('rejects an incomplete 50-key theme', () => {
    const directory = temporaryThemeDirectory();
    const document = structuredClone(createThemeDocument()) as {
      theme: Record<string, unknown>;
    };
    delete document.theme.syntaxPunctuation;

    expect(() => assertGeneratedThemeCurrent(writeDocument(directory, document))).toThrow(
      'must exactly match',
    );
  });

  it('rejects unresolved and circular definition references', () => {
    const unresolvedDirectory = temporaryThemeDirectory();
    const unresolved = structuredClone(createThemeDocument()) as {
      defs: Record<string, unknown>;
    };
    unresolved.defs.alias = 'missing';

    expect(() =>
      assertGeneratedThemeCurrent(writeDocument(unresolvedDirectory, unresolved)),
    ).toThrow('undefined definition');

    const circularDirectory = temporaryThemeDirectory();
    const circular = structuredClone(createThemeDocument()) as {
      defs: Record<string, unknown>;
    };
    circular.defs.first = 'second';
    circular.defs.second = 'first';

    expect(() => assertGeneratedThemeCurrent(writeDocument(circularDirectory, circular))).toThrow(
      'Circular definition reference',
    );
  });

  it('rejects invalid and non-core raw definitions', () => {
    const invalidDirectory = temporaryThemeDirectory();
    const invalid = structuredClone(createThemeDocument()) as {
      defs: Record<string, unknown>;
    };
    invalid.defs.primary = 'not a valid reference';

    expect(() => assertGeneratedThemeCurrent(writeDocument(invalidDirectory, invalid))).toThrow(
      'must be a fixed #RRGGBB color or reference',
    );

    const nonCoreDirectory = temporaryThemeDirectory();
    const nonCore = structuredClone(createThemeDocument()) as {
      defs: Record<string, unknown>;
    };
    nonCore.defs.primary = '#ffffff';

    expect(() => assertGeneratedThemeCurrent(writeDocument(nonCoreDirectory, nonCore))).toThrow(
      'not an approved core color',
    );
  });
});
