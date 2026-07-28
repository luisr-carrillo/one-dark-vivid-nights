import { assertValidTheme, oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import { createThemeFamily } from './theme-family.ts';
import { renderThemeFamily } from './render.ts';

/** Renders the one platform artifact after validating the shared core contract. */
export function renderGeneratedTheme(): string {
  assertValidTheme(theme);
  return renderThemeFamily(createThemeFamily());
}
