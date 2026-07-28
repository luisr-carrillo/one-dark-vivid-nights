import type { ThemeFamily } from './theme-contract.ts';

const INDENT = '  ';
const PRINT_WIDTH = 100;

function renderJson(value: unknown, depth = 0): string {
  if (Array.isArray(value)) {
    const entries = value.map((entry) => renderJson(entry, depth + 1));
    const inline = `[${entries.join(', ')}]`;

    if (
      value.every((entry) => entry === null || typeof entry !== 'object') &&
      depth * 2 + inline.length <= PRINT_WIDTH
    ) {
      return inline;
    }

    const indent = INDENT.repeat(depth + 1);
    return `[\n${entries.map((entry) => `${indent}${entry}`).join(',\n')}\n${INDENT.repeat(depth)}]`;
  }

  if (value !== null && typeof value === 'object') {
    const indent = INDENT.repeat(depth + 1);
    const entries = Object.entries(value).map(
      ([key, entry]) => `${indent}${JSON.stringify(key)}: ${renderJson(entry, depth + 1)}`,
    );
    return `{\n${entries.join(',\n')}\n${INDENT.repeat(depth)}}`;
  }

  return JSON.stringify(value);
}

/** Renders a Zed theme family to deterministic JSON. */
export function renderThemeFamily(family: ThemeFamily): string {
  return `${renderJson(family)}\n`;
}
