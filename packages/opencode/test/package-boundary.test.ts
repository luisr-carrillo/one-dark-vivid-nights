import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { assertPackageMetadata, packageContract } from '../src/package-contract.ts';

const packageDirectory = dirname(dirname(fileURLToPath(import.meta.url)));

describe('OpenCode package boundary', () => {
  it('remains private and depends only on workspace core', () => {
    const metadata = JSON.parse(
      readFileSync(join(packageDirectory, 'package.json'), 'utf8'),
    ) as unknown;

    expect(() => assertPackageMetadata(metadata)).not.toThrow();
    expect(packageContract.generatedTheme).toBe('themes/one-dark-vivid-nights.json');
  });

  it('does not import sibling adapters or author raw palette colors', () => {
    const sources = ['definitions.ts', 'theme-document.ts', 'theme-contract.ts']
      .map((file) => readFileSync(join(packageDirectory, 'src', file), 'utf8'))
      .join('\n');

    expect(sources).not.toMatch(/packages\/(vscode|zed)|one-dark-vivid-nights-(vscode|zed)/);
    expect(sources).not.toMatch(/#[0-9A-Fa-f]{6}/);
    expect(sources).toContain("from '@one-dark-vivid-nights/core'");
  });
});
