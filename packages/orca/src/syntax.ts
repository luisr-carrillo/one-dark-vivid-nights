import {
  nightFlatTextMateRules,
  primaryLanguageTextMateRules,
  type TextMateRule,
} from '@one-dark-vivid-nights/textmate';
import { oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';

type Settings = { foreground?: string; fontStyle?: string };
type OrcaRule = { scope: string | string[]; settings: Settings };

const settingsKeys = ['foreground', 'fontStyle'] as const;
const maxScopeLength = 512;

/** Match the tokens emitted by Monaco 0.55.1 and Orca's language providers. */
const orcaSyntaxRules: readonly TextMateRule[] = [
  {
    name: 'JSON and configuration keys',
    scope: ['support.type.property-name', 'type.yaml'],
    settings: { foreground: theme.syntax.property },
  },
  {
    name: 'YAML literals and stylesheet selectors and values',
    scope: ['keyword.yaml', 'tag.css', 'tag.scss', 'attribute.value.css', 'attribute.value.scss'],
    settings: { foreground: theme.syntax.constant },
  },
  {
    name: 'Stylesheet properties',
    // VS Code's SCSS grammar uses support.type.property-name.css for standard
    // declarations, including the properties in the SCSS fixture.
    scope: ['attribute.name.css', 'attribute.name.scss', 'support.type.property-name.css'],
    settings: { foreground: theme.syntax.foreground },
  },
  {
    name: 'JavaScript and TypeScript unclassified syntax',
    // Monaco emits invalid.ts for the valid @ decorator marker. The shared
    // theme uses the normal foreground for generic invalid.illegal scopes.
    scope: ['invalid.js', 'invalid.ts'],
    settings: { foreground: theme.syntax.foreground },
  },
  {
    name: 'JavaScript and TypeScript regular expression escapes',
    scope: ['regexp.escape.js', 'regexp.escape.ts'],
    settings: { foreground: theme.syntax.escape },
  },
  {
    name: 'JavaScript and TypeScript regular expression controls',
    scope: ['regexp.escape.control.js', 'regexp.escape.control.ts'],
    settings: { foreground: theme.syntax.constant },
  },
  {
    name: 'XML entities',
    scope: 'string.escape.xml',
    settings: { foreground: theme.syntax.constant },
  },
  {
    name: 'YAML anchors and aliases',
    scope: 'namespace.yaml',
    settings: { foreground: theme.syntax.variable },
  },
  {
    name: 'Markdown quote marker',
    scope: 'punctuation.definition.quote.begin.markdown',
    settings: { foreground: theme.syntax.comment },
  },
  {
    name: 'Punctuation and Markdown prose',
    scope: [
      // Orca's built-in HTML/XML delimiter aliases read this TextMate scope.
      'punctuation.definition.tag',
      'delimiter',
      'operators.yaml',
      'text.html.markdown',
    ],
    settings: { foreground: theme.syntax.foreground },
  },
];

function selectors(rule: TextMateRule): string[] {
  const scopes = typeof rule.scope === 'string' ? [rule.scope] : rule.scope;
  return scopes
    .flatMap((scope) => scope.split(','))
    .map((scope) => scope.trim())
    .filter(Boolean);
}

/**
 * Compact the shared TextMate rules without changing Orca's longest-scope,
 * later-rule precedence for either color or font style.
 */
export function createSyntaxRules(): OrcaRule[] {
  const rules = [...nightFlatTextMateRules, ...primaryLanguageTextMateRules, ...orcaSyntaxRules];
  const scoped = new Map<string, Settings>();

  for (const rule of rules) {
    for (const selector of selectors(rule)) {
      // Orca's Markdown exception would promote the generic contextual heading
      // rule above the explicit Markdown heading colors used by VS Code.
      if (/\s/.test(selector)) continue;
      scoped.set(selector, { ...scoped.get(selector), ...rule.settings });
    }
  }

  const groups = new Map<string, string[]>();
  for (const [scope, settings] of scoped) {
    const changes: Settings = {};
    for (const key of settingsKeys) {
      const value = settings[key];
      if (value === undefined) continue;

      let parent = scope;
      let inherited: string | undefined;
      while (parent.includes('.')) {
        parent = parent.slice(0, parent.lastIndexOf('.'));
        inherited = scoped.get(parent)?.[key];
        if (inherited !== undefined) break;
      }
      if (value !== inherited) changes[key] = value;
    }

    if (Object.keys(changes).length === 0) continue;
    const settingsJson = JSON.stringify(changes);
    const chunks = groups.get(settingsJson) ?? [];
    const last = chunks.at(-1);
    if (last === undefined || last.length + 1 + scope.length > maxScopeLength) {
      chunks.push(scope);
    } else {
      chunks[chunks.length - 1] = `${last},${scope}`;
    }
    groups.set(settingsJson, chunks);
  }

  // Each array entry has its own 512-character cap. Share the settings across
  // chunks so the full theme fits in Orca's 16 KiB artifact.
  return Array.from(groups, ([settings, scopes]) => ({
    scope: scopes.length === 1 ? scopes[0]! : scopes,
    settings: JSON.parse(settings) as Settings,
  }));
}
