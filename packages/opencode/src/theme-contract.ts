import {
  collectLeaves,
  oneDarkVividNights as coreTheme,
  type HexColor,
} from '@one-dark-vivid-nights/core';

export const OPEN_CODE_SCHEMA_URL = 'https://opencode.ai/theme.json' as const;
export const OPEN_CODE_TARGET_VERSION = '1.18.9' as const;

/** The stable public-schema/runtime intersection targeted by this adapter. */
export const stableThemeKeys = Object.freeze([
  'primary',
  'secondary',
  'accent',
  'error',
  'warning',
  'success',
  'info',
  'text',
  'textMuted',
  'background',
  'backgroundPanel',
  'backgroundElement',
  'border',
  'borderActive',
  'borderSubtle',
  'diffAdded',
  'diffRemoved',
  'diffContext',
  'diffHunkHeader',
  'diffHighlightAdded',
  'diffHighlightRemoved',
  'diffAddedBg',
  'diffRemovedBg',
  'diffContextBg',
  'diffLineNumber',
  'diffAddedLineNumberBg',
  'diffRemovedLineNumberBg',
  'markdownText',
  'markdownHeading',
  'markdownLink',
  'markdownLinkText',
  'markdownCode',
  'markdownBlockQuote',
  'markdownEmph',
  'markdownStrong',
  'markdownHorizontalRule',
  'markdownListItem',
  'markdownListEnumeration',
  'markdownImage',
  'markdownImageText',
  'markdownCodeBlock',
  'syntaxComment',
  'syntaxKeyword',
  'syntaxFunction',
  'syntaxVariable',
  'syntaxString',
  'syntaxNumber',
  'syntaxType',
  'syntaxOperator',
  'syntaxPunctuation',
] as const);

/** The TUI shell subset intentionally delivered by phase 1. */
export const phaseOneThemeKeys = Object.freeze(stableThemeKeys.slice(0, 15));

export type OpenCodeThemeKey = (typeof stableThemeKeys)[number];
export type DefinitionName = string;
export type DefinitionReference = string;
export type DefinitionValue = HexColor | DefinitionReference;

export interface OpenCodeThemeDocument {
  readonly $schema: typeof OPEN_CODE_SCHEMA_URL;
  readonly defs: Readonly<Record<DefinitionName, DefinitionValue>>;
  readonly theme: Readonly<Partial<Record<OpenCodeThemeKey, DefinitionReference>>>;
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isHexColor(value: unknown): value is HexColor {
  return typeof value === 'string' && /^#[0-9A-Fa-f]{6}$/.test(value);
}

const approvedCoreColors = new Set(
  collectLeaves(coreTheme)
    .map((leaf) => leaf.value)
    .filter((value): value is HexColor => isHexColor(value)),
);

function assertDefinitionReferencesResolve(definitions: Record<string, unknown>): void {
  const visiting = new Set<string>();
  const resolved = new Set<string>();

  const resolve = (name: string): void => {
    if (resolved.has(name)) return;
    assert(name in definitions, `Definition references an undefined definition: ${name}`);
    assert(!visiting.has(name), `Circular definition reference: ${name}`);
    visiting.add(name);

    const value = definitions[name];
    if (!isHexColor(value)) {
      assert(
        typeof value === 'string',
        `Definition ${name} must be a fixed #RRGGBB color or reference`,
      );
      resolve(value);
    }

    visiting.delete(name);
    resolved.add(name);
  };

  for (const name of Object.keys(definitions)) resolve(name);
}

function assertDefinitionProvenance(definitions: Record<string, unknown>): void {
  for (const [name, value] of Object.entries(definitions)) {
    if (isHexColor(value)) {
      assert(
        approvedCoreColors.has(value),
        `Definition ${name} is not an approved core color: ${value}`,
      );
    }
  }
}

/** Validates the strict, offline OpenCode theme subset used by this package. */
export function assertThemeDocument(
  document: unknown,
  requiredThemeKeys: readonly OpenCodeThemeKey[] = stableThemeKeys,
): asserts document is OpenCodeThemeDocument {
  assert(isRecord(document), 'Theme document must be an object');
  const rootKeys = Object.keys(document).toSorted();
  assert(
    rootKeys.join(',') === '$schema,defs,theme',
    `Theme document has unsupported properties: ${rootKeys.join(', ')}`,
  );
  assert(document.$schema === OPEN_CODE_SCHEMA_URL, 'Theme document has an unsupported schema URL');
  assert(isRecord(document.defs), 'Theme document defs must be an object');
  assert(isRecord(document.theme), 'Theme document theme must be an object');

  const definitions = document.defs;
  const definitionNames = Object.keys(definitions);
  assert(definitionNames.length > 0, 'Theme document must define at least one color');
  for (const [name, value] of Object.entries(definitions)) {
    assert(/^[a-z][A-Za-z0-9]*$/.test(name), `Invalid definition name: ${name}`);
    assert(
      isHexColor(value) || (typeof value === 'string' && /^[a-z][A-Za-z0-9]*$/.test(value)),
      `Definition ${name} must be a fixed #RRGGBB color or reference`,
    );
  }
  assertDefinitionReferencesResolve(definitions);
  assertDefinitionProvenance(definitions);

  const theme = document.theme;
  const actualThemeKeys = Object.keys(theme).toSorted();
  const expectedThemeKeys = [...requiredThemeKeys].toSorted();
  assert(
    actualThemeKeys.join(',') === expectedThemeKeys.join(','),
    `Theme keys must exactly match the required vocabulary: ${expectedThemeKeys.join(', ')}`,
  );
  for (const [key, value] of Object.entries(theme)) {
    assert(stableThemeKeys.includes(key as OpenCodeThemeKey), `Unsupported theme key: ${key}`);
    assert(typeof value === 'string', `Theme key ${key} must be a definition reference`);
    assert(value in definitions, `Theme key ${key} references an undefined definition: ${value}`);
  }
}
