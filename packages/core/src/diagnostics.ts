import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/** Severity colors for errors, warnings, information, and hints. */
export const diagnostics = deepFreeze({
  error: palette.invalid,
  errorStrong: palette.errorStrong,
  warning: palette.orange,
  info: palette.signal,
  hint: palette.inkMuted,
});
