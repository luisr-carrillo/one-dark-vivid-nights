export const packageContract = Object.freeze({
  name: 'one-dark-vivid-nights-opencode',
  private: true,
  target: 'OpenCode 1.18.9 TUI',
  generatedTheme: 'themes/one-dark-vivid-nights.json',
} as const);

interface PackageJson {
  readonly name?: unknown;
  readonly private?: unknown;
  readonly dependencies?: unknown;
  readonly devDependencies?: unknown;
  readonly publishConfig?: unknown;
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

/** Rejects plugin, runtime, publication, or non-core dependency capability. */
export function assertPackageMetadata(value: unknown): void {
  assert(value !== null && typeof value === 'object', 'package metadata must be an object');
  const metadata = value as PackageJson;
  assert(metadata.name === packageContract.name, 'unexpected package name');
  assert(metadata.private === true, 'package must remain private');
  assert(
    metadata.publishConfig === undefined,
    'package must not declare publication configuration',
  );
  assert(metadata.dependencies === undefined, 'package must not declare runtime dependencies');
  assert(
    metadata.devDependencies !== null && typeof metadata.devDependencies === 'object',
    'package must declare the workspace core dependency',
  );
  assert(
    Object.keys(metadata.devDependencies as Record<string, unknown>).join(',') ===
      '@one-dark-vivid-nights/core',
    'package may depend only on @one-dark-vivid-nights/core',
  );
  assert(
    (metadata.devDependencies as Record<string, unknown>)['@one-dark-vivid-nights/core'] ===
      'workspace:*',
    'core dependency must use workspace:*',
  );
}
