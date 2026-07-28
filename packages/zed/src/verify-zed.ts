import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertGeneratedThemeCurrent } from './check-generated.ts';
import { createThemeFamily } from './theme-family.ts';
import { renderThemeFamily } from './render.ts';
import { THEME_FILE_NAME, themeFilePath } from './theme-file.ts';

interface ExtensionManifest {
  readonly id?: string;
  readonly name?: string;
  readonly version?: string;
  readonly schema_version?: number;
  readonly authors?: readonly string[];
  readonly description?: string;
  readonly repository?: string;
}

function parseToml(content: string): ExtensionManifest {
  const manifest: Record<string, unknown> = {};
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const separator = trimmed.indexOf('=');
    if (separator === -1) continue;
    const key = trimmed.slice(0, separator).trim();
    const raw = trimmed.slice(separator + 1).trim();
    const value = raw.replace(/^["']|["']$/g, '');
    if (key === 'schema_version') {
      manifest[key] = Number(value);
    } else if (key === 'authors') {
      manifest[key] = [value];
    } else {
      manifest[key] = value;
    }
  }
  return manifest;
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

function verifyExtensionManifest(): void {
  const manifestPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'extension.toml');
  const content = readFileSync(manifestPath, 'utf8');
  const manifest = parseToml(content);

  assert(manifest.id === 'one-dark-vivid-nights-theme', `unexpected extension id: ${manifest.id}`);
  assert(manifest.name === 'One Dark Vivid Nights', `unexpected extension name: ${manifest.name}`);
  assert(manifest.version === '0.1.0', `unexpected extension version: ${manifest.version}`);
  assert(manifest.schema_version === 1, `unexpected schema_version: ${manifest.schema_version}`);
  assert(
    Array.isArray(manifest.authors) && manifest.authors.length > 0,
    'extension.toml must list at least one author',
  );
  assert(
    typeof manifest.description === 'string' && manifest.description.length > 0,
    'extension.toml must have a description',
  );
  assert(
    typeof manifest.repository === 'string' && /^https?:\/\//.test(manifest.repository),
    'extension.toml must have a repository URL',
  );
}

function verifyThemeDocument(): void {
  const family = createThemeFamily();

  assert(family.$schema === 'https://zed.dev/schema/themes/v0.2.0.json', 'unexpected schema URL');
  assert(family.name === 'One Dark Vivid Nights', 'unexpected family name');
  assert(family.author === 'luisr-carrillo', 'unexpected author');
  assert(family.themes.length === 1, 'theme family must contain exactly one theme');

  const [theme] = family.themes;
  assert(theme != null, 'theme is missing');
  assert(theme.name === 'One Dark Vivid Nights', 'unexpected theme name');
  assert(theme.appearance === 'dark', 'theme must be dark');

  const style = theme.style;
  assert(style['editor.background'] != null, 'editor.background is required');
  assert(style['terminal.ansi.red'] != null, 'terminal ANSI palette is incomplete');
  assert(style.syntax != null && style.syntax.comment != null, 'syntax mapping is required');
}

function verifyDeterminism(): void {
  const first = renderThemeFamily(createThemeFamily());
  const second = renderThemeFamily(createThemeFamily());
  assert(first === second, 'theme rendering is not deterministic');
}

function main(): void {
  verifyExtensionManifest();
  verifyThemeDocument();
  assertGeneratedThemeCurrent();
  verifyDeterminism();
  console.log(`verified Zed theme: ${THEME_FILE_NAME} at ${themeFilePath()}`);
}

main();
