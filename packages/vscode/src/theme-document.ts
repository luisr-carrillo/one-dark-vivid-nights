import { oneDarkVividNights as theme } from '@onedark-vivid-nights/core'
import { workbenchColors } from './workbench.ts'

/** The complete native VS Code theme document produced by this adapter. */
export interface ThemeDocument {
  name: string
  type: 'dark'
  semanticHighlighting: boolean
  colors: Readonly<Record<string, string>>
  tokenColors: readonly unknown[]
  semanticTokenColors: Readonly<Record<string, unknown>>
}

/**
 * Composes the theme document from authored mappings. TextMate and
 * semantic-token structures arrive with the syntax phase; their containers
 * keep the document shape stable from the start.
 */
export function createThemeDocument(): ThemeDocument {
  return {
    name: theme.name,
    type: 'dark',
    semanticHighlighting: false,
    colors: workbenchColors,
    tokenColors: [],
    semanticTokenColors: {},
  }
}
