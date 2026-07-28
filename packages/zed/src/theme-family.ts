import type { MutableStyle, Theme, ThemeFamily } from './theme-contract.ts';
import { applyStatusAndTerminalStyle, applySyntaxStyle, applyWorkbenchStyle } from './style.ts';

const FAMILY_NAME = 'One Dark Vivid Nights';
const AUTHOR = 'luisr-carrillo';

/** Composes the full Zed theme family object. */
export function createThemeFamily(): ThemeFamily {
  const style: MutableStyle = {};
  applyWorkbenchStyle(style);
  applyStatusAndTerminalStyle(style);
  applySyntaxStyle(style);

  const zedTheme: Theme = {
    name: FAMILY_NAME,
    appearance: 'dark',
    style,
  };

  return {
    $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
    name: FAMILY_NAME,
    author: AUTHOR,
    themes: [zedTheme],
  };
}
