import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/** Background hierarchy from the outermost chrome to selectable content. */
export const surfaces = deepFreeze({
  chrome: palette.chrome,
  canvas: palette.canvas,
  workbench: palette.canvas,
  input: palette.elevated,
  active: palette.active,
  hover: palette.active,
  controlHover: palette.active,
  inactiveSelected: palette.active,
  elevated: palette.elevated,
  picker: palette.elevated,
  dialog: palette.elevated,
  selected: palette.selected,
});

/** Borders and separators, from hairline dividers to the focus boundary. */
export const boundaries = deepFreeze({
  subtle: palette.boundarySubtle,
  strong: palette.boundaryStrong,
  tabDivider: palette.boundarySubtle,
  floating: palette.boundaryStrong,
  editorFrame: palette.boundaryStrong,
  editorAreaFrame: palette.boundarySubtle,
  annotation: palette.boundaryFocus,
  control: palette.boundaryStrong,
  actionFrame: palette.boundaryStrong,
  activeIndicator: palette.inkBright,
  inactiveIndicator: palette.inkBright,
  actionSeparator: palette.boundaryFocus,
  pointerOutline: palette.boundaryFocus,
  sashHover: palette.boundaryFocus,
  focus: palette.boundaryFocus,
});
