import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/** Change states reported by version control. */
export const versionControl = deepFreeze({
  added: palette.added,
  modified: palette.modified,
  deleted: palette.deleted,
  renamed: palette.signal,
  ignored: palette.ignored,
  addedOverlay: palette.addedOverlay,
  deletedOverlay: palette.deletedOverlay,
});
