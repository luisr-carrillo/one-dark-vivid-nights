import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/**
 * Platform-neutral syntax roles. Distinct concepts stay distinct even when
 * they share one canonical hue, so adapters can refine them independently.
 * The one and only comment color is `#7f848e`.
 */
export const syntax = deepFreeze({
  foreground: palette.ink,
  comment: palette.inkMuted,
  variable: palette.red,
  property: palette.red,
  type: palette.yellow,
  function: palette.blue,
  constructor: palette.blue,
  operator: palette.cyan,
  enumMember: palette.cyan,
  escape: palette.cyan,
  constant: palette.orange,
  number: palette.orange,
  string: palette.green,
  keyword: palette.purple,
  invalid: palette.invalid,
});
