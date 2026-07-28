import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const SRC_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');

const PROHIBITED_PATTERNS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  {
    label: 'platform product name',
    pattern: /vscode|visual\s*studio\s*code|textmate/i,
  },
  {
    label: 'workbench color identifier',
    pattern:
      /\b(?:activityBar|sideBar|statusBar|titleBar|editorGroup|peekView|quickInput|breadcrumb|statusBarItem)\.[A-Za-z]/,
  },
  {
    label: 'theme document key',
    pattern: /\b(?:tokenColors|semanticTokenColors|semanticHighlighting)\b/,
  },
  {
    label: 'grammar scope selector',
    pattern: /\b(?:entity|support|storage|markup|meta|punctuation)\.[a-z]/,
  },
];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      return sourceFiles(path);
    }
    return entry.name.endsWith('.ts') ? [path] : [];
  });
}

describe('platform-neutral core boundary', () => {
  const files = sourceFiles(SRC_DIR);

  it('has source files to inspect', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  for (const { label, pattern } of PROHIBITED_PATTERNS) {
    it(`contains no ${label}`, () => {
      for (const file of files) {
        const source = readFileSync(file, 'utf8');
        expect(pattern.test(source), `${file} must not contain ${label}`).toBe(false);
      }
    });
  }
});
