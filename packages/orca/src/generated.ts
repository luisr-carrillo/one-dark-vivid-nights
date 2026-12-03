import { assertValidTheme, oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import { appTokens } from './tokens.ts';
import { createSyntaxRules } from './syntax.ts';
import { terminalTheme } from './terminal.ts';

export function renderAppTheme(): string {
  assertValidTheme(theme);
  const document = {
    schemaVersion: 1,
    base: 'dark',
    tokens: appTokens,
    tokenColors: createSyntaxRules(),
  };
  const rendered = `${JSON.stringify(document)}\n`;
  if (Buffer.byteLength(rendered, 'utf8') > 16 * 1024) {
    throw new Error('Orca app theme exceeds its 16 KiB limit');
  }
  return rendered;
}

export function renderTerminalTheme(): string {
  assertValidTheme(theme);
  return `${JSON.stringify(terminalTheme, null, 2)}\n`;
}
