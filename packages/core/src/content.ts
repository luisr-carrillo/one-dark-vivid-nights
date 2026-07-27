import { deepFreeze } from './freeze.js'
import { palette } from './palette.js'

/** Neutral text and content tones outside syntax highlighting. */
export const content = deepFreeze({
  foreground: palette.ink,
  foregroundBright: palette.inkBright,
  foregroundFaint: palette.inkFaint,
})
