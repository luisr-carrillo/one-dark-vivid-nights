import { boundaries, surfaces } from './surfaces.js';
import { content } from './content.js';
import { diagnostics } from './diagnostics.js';
import { deepFreeze } from './freeze.js';
import { interaction } from './interaction.js';
import { syntax } from './syntax.js';
import { terminal } from './terminal.js';
import { versionControl } from './version-control.js';

/**
 * The single One Dark Vivid Nights theme. There are no variants, overrides,
 * or configuration inputs; this is the complete visual contract.
 */
export const oneDarkVividNights = deepFreeze({
  name: 'One Dark Vivid Nights',
  appearance: 'dark',
  surfaces,
  boundaries,
  content,
  syntax,
  interaction,
  diagnostics,
  versionControl,
  terminal,
} as const);

export type Theme = typeof oneDarkVividNights;

/** Color roles shared by palette variants without pinning their literal values. */
export type ThemeRoles<T = Theme> = T extends string
  ? string
  : { readonly [K in keyof T]: ThemeRoles<T[K]> };
