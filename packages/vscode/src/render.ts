import type { ThemeDocument } from './theme-document.ts';

function sortRecord<T>(record: Readonly<Record<string, T>>): Record<string, T> {
  return Object.fromEntries(
    Object.entries(record).toSorted(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  );
}

function renderTextMateRules(rules: ThemeDocument['tokenColors']) {
  return rules.map((rule) => ({
    ...rule,
    scope: Array.isArray(rule.scope) ? rule.scope.join(', ') : rule.scope,
  }));
}

/**
 * Serializes the theme document deterministically: fixed top-level key order,
 * code-unit-sorted color keys, authored TextMate rule order, two-space JSON,
 * and a trailing newline. Repeated renders are byte-identical.
 */
export function renderThemeDocument(document: ThemeDocument): string {
  const ordered = {
    name: document.name,
    type: document.type,
    semanticHighlighting: document.semanticHighlighting,
    colors: sortRecord(document.colors),
    tokenColors: renderTextMateRules(document.tokenColors),
    semanticTokenColors: sortRecord(document.semanticTokenColors),
  };
  return `${JSON.stringify(ordered, null, 2)}\n`;
}
