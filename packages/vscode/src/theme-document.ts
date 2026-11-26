import {
  oneDarkVividNights as theme,
  palette as basePalette,
  oneDarkVividNightsOled,
  oledPalette,
} from '@one-dark-vivid-nights/core';
import { createSemanticTokenColors } from './semantic.ts';
import { createNightFlatTextMateRules } from './textmate-night-flat.ts';
import { createPrimaryLanguageTextMateRules } from './textmate-primary.ts';
import type { TextMateRule } from './textmate.ts';
import { createWorkbenchColors } from './workbench.ts';

// Leave these optional colors to VS Code. Transparent overrides are not
// equivalent to omission: tab hover CSS would still replace the active underline.
// A bracket-match foreground would override bracket-pair colorization.
const oledNativeColors = new Set([
  'editor.lineHighlightBorder',
  'editorBracketMatch.foreground',
  'editorGroupHeader.border',
  'editorGroupHeader.tabsBorder',
  'editorWidget.resizeBorder',
  'tab.hoverBorder',
  'tab.unfocusedHoverBorder',
]);

/** The complete native VS Code theme document produced by this adapter. */
export interface ThemeDocument {
  name: string;
  type: 'dark';
  semanticHighlighting: boolean;
  colors: Readonly<Record<string, string>>;
  tokenColors: readonly TextMateRule[];
  semanticTokenColors: Readonly<Record<string, string>>;
}

/**
 * Composes the theme document from independently authored workbench,
 * TextMate, and semantic-token mappings.
 */
export function createThemeDocument(variant: 'base' | 'oled' = 'base'): ThemeDocument {
  const selectedTheme = variant === 'oled' ? oneDarkVividNightsOled : theme;
  const palette = variant === 'oled' ? oledPalette : basePalette;
  const colors = createWorkbenchColors(selectedTheme, palette);
  return {
    name: selectedTheme.name,
    type: 'dark',
    semanticHighlighting: true,
    colors:
      variant === 'oled'
        ? Object.freeze(
            Object.fromEntries(Object.entries(colors).filter(([id]) => !oledNativeColors.has(id))),
          )
        : colors,
    tokenColors: [
      ...createNightFlatTextMateRules(selectedTheme, palette),
      ...createPrimaryLanguageTextMateRules(selectedTheme),
    ],
    semanticTokenColors: createSemanticTokenColors(selectedTheme),
  };
}
