import { oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import { semanticTokenColors } from './semantic.ts';
import { nightFlatTextMateRules } from './textmate-night-flat.ts';
import { primaryLanguageTextMateRules } from './textmate-primary.ts';
import type { TextMateRule } from './textmate.ts';
import { workbenchColors } from './workbench.ts';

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
export function createThemeDocument(): ThemeDocument {
  return {
    name: theme.name,
    type: 'dark',
    semanticHighlighting: true,
    colors: workbenchColors,
    tokenColors: [...nightFlatTextMateRules, ...primaryLanguageTextMateRules],
    semanticTokenColors,
  };
}
