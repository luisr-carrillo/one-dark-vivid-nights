import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/** Terminal surface, text, and the complete sixteen-color ANSI palette. */
export const terminal = deepFreeze({
  foreground: palette.ink,
  background: palette.canvas,
  cursor: palette.signal,
  selection: palette.terminalSelection,
  ansi: deepFreeze({
    black: palette.ansiBlack,
    red: palette.ansiRed,
    green: palette.ansiGreen,
    yellow: palette.ansiYellow,
    blue: palette.ansiBlue,
    magenta: palette.ansiMagenta,
    cyan: palette.ansiCyan,
    white: palette.inkBright,
    brightBlack: palette.ansiBrightBlack,
    brightRed: palette.ansiBrightRed,
    brightGreen: palette.ansiBrightGreen,
    brightYellow: palette.ansiBrightYellow,
    brightBlue: palette.ansiBrightBlue,
    brightMagenta: palette.ansiBrightMagenta,
    brightCyan: palette.ansiBrightCyan,
    brightWhite: palette.ansiBrightWhite,
  }),
});
