import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/** Interactive states: cursors, selections, highlights, and controls in motion. */
export const interaction = deepFreeze({
  accent: palette.blue,
  indicator: palette.indicator,
  primaryAction: palette.action,
  cursor: palette.signal,
  selection: palette.selection,
  selectionHighlight: palette.selectionHighlight,
  bracketMatch: palette.bracketMatch,
  findMatch: palette.findMatch,
  wordHighlightBorder: palette.inkMuted,
  link: palette.blue,
  scrollbar: palette.scrollbar,
  scrollbarHover: palette.scrollbarHover,
  scrollbarActive: palette.scrollbarActive,
});
