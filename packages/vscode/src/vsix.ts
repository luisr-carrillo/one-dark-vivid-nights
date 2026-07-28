import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { unzipSync } from 'fflate';

interface ExtensionManifest {
  readonly name: string;
  readonly version: string;
  readonly license: string;
  readonly contributes: {
    readonly themes: readonly {
      readonly path: string;
    }[];
  };
}

const extensionRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

function extensionManifest(): ExtensionManifest {
  return JSON.parse(readFileSync(join(extensionRoot, 'package.json'), 'utf8')) as ExtensionManifest;
}

export function defaultVsixPath(): string {
  const manifest = extensionManifest();
  return join(extensionRoot, `${manifest.name}-${manifest.version}.vsix`);
}

function vsceExecutable(): string {
  const packagePath = require.resolve('@vscode/vsce/package.json');
  const packageJson = JSON.parse(readFileSync(packagePath, 'utf8')) as {
    readonly bin: { readonly vsce: string };
  };
  return join(dirname(packagePath), packageJson.bin.vsce);
}

/** Runtime entries required by the manifest plus the mandatory extension documents. */
export function expectedVsixEntries(manifest = extensionManifest()): ReadonlySet<string> {
  const themeEntries = manifest.contributes.themes.map((theme) => {
    if (!theme.path.startsWith('./')) {
      throw new Error(`Theme contribution path must be relative: ${theme.path}`);
    }
    return `extension/${theme.path.slice(2)}`;
  });

  const licenseEntry = manifest.license === 'MIT' ? 'extension/LICENSE.txt' : 'extension/LICENSE';
  return new Set([
    '[Content_Types].xml',
    'extension.vsixmanifest',
    'extension/package.json',
    licenseEntry,
    'extension/NOTICE.md',
    'extension/readme.md',
    ...themeEntries,
  ]);
}

function packageVsix(output: string): void {
  const result = spawnSync(
    process.execPath,
    [vsceExecutable(), 'package', '--no-dependencies', '--out', output],
    {
      cwd: extensionRoot,
      encoding: 'utf8',
    },
  );
  if (result.status !== 0) {
    throw new Error(`VSIX packaging failed:\n${result.stdout}\n${result.stderr}`);
  }
}

/** Inspects one exact archive without shell ZIP tools. */
export function inspectVsix(archivePath: string): readonly string[] {
  const resolvedPath = resolve(archivePath);
  if (!existsSync(resolvedPath)) {
    throw new Error(`VSIX archive does not exist: ${resolvedPath}`);
  }

  const entries = Object.keys(unzipSync(readFileSync(resolvedPath))).toSorted();
  const expected = expectedVsixEntries();
  const unexpected = entries.filter((entry) => !expected.has(entry));
  const missing = [...expected].filter((entry) => !entries.includes(entry));

  if (unexpected.length > 0 || missing.length > 0) {
    throw new Error(
      `VSIX runtime allowlist mismatch; missing: ${missing.join(', ') || 'none'}; unexpected: ${unexpected.join(', ') || 'none'}`,
    );
  }

  return entries;
}

/** Packages to a unique path and verifies that exact archive without shell ZIP tools. */
export function verifyVsix(): readonly string[] {
  const temporaryDirectory = mkdtempSync(join(tmpdir(), 'one-dark-vivid-nights-'));
  const archivePath = join(temporaryDirectory, 'one-dark-vivid-nights.vsix');

  try {
    packageVsix(archivePath);
    return inspectVsix(archivePath);
  } finally {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
}
