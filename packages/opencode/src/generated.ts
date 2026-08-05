import { createThemeDocument } from './theme-document.ts';
import { renderThemeDocument } from './render.ts';

export function renderGeneratedTheme(): string {
  return renderThemeDocument(createThemeDocument());
}
