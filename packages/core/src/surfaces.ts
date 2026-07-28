import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/** Background hierarchy from the outermost chrome to selectable content. */
export const surfaces = deepFreeze({
  chrome: palette.chrome,
  canvas: palette.canvas,
  active: palette.active,
  elevated: palette.elevated,
  selected: palette.selected,
});

/** Borders and separators, from hairline dividers to the focus boundary. */
export const boundaries = deepFreeze({
  subtle: palette.boundarySubtle,
  strong: palette.boundaryStrong,
  focus: palette.boundaryFocus,
});
