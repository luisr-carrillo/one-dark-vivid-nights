import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/** Interactive states: cursors, selections, highlights, and controls in motion. */
export const interaction = deepFreeze({
  accent: palette.blue,
  indicator: palette.indicator,
  primaryAction: palette.action,
  primaryActionHover: palette.boundaryFocus,
  prominentActionHover: palette.boundaryFocus,
  cursor: palette.signal,
  selection: palette.selection,
  editorSelection: palette.selection,
  editorInactiveSelection: palette.selection,
  editorSelectionMatch: palette.selectionHighlight,
  editorSelectionMatchBorder: palette.boundaryFocus,
  selectionHighlight: palette.selectionHighlight,
  bracketMatch: palette.bracketMatch,
  findMatch: palette.findMatch,
  findMatchOccurrenceBorder: palette.orange,
  inactiveModifiedBorder: palette.boundaryFocus,
  wordHighlightBorder: palette.inkMuted,
  link: palette.blue,
  scrollbar: palette.scrollbar,
  scrollbarHover: palette.scrollbarHover,
  scrollbarActive: palette.scrollbarActive,
});
