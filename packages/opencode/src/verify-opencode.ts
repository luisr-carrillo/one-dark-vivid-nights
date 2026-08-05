import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertGeneratedThemeCurrent } from './check-generated.ts';
import { renderGeneratedTheme } from './generated.ts';
import { assertPackageMetadata } from './package-contract.ts';
import { THEME_FILE_NAME, themeFilePath } from './theme-file.ts';

function packageJsonPath(): string {
  return join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json');
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function verifyDeterminism(): void {
  assert(renderGeneratedTheme() === renderGeneratedTheme(), 'theme rendering is not deterministic');
}

function main(): void {
  assertPackageMetadata(JSON.parse(readFileSync(packageJsonPath(), 'utf8')));
  assertGeneratedThemeCurrent();
  verifyDeterminism();
  console.log(`verified OpenCode TUI theme: ${THEME_FILE_NAME} at ${themeFilePath()}`);
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
