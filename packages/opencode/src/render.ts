import type { OpenCodeThemeDocument } from './theme-contract.ts';

/** Renders the fixed document with stable indentation, ordering, and a final newline. */
export function renderThemeDocument(document: OpenCodeThemeDocument): string {
  return `${JSON.stringify(document, null, 2)}\n`;
}
