import { deepFreeze } from './freeze.js';

/**
 * Canonical One Dark Vivid Nights colors. Every approved value is defined here
 * exactly once; semantic domains reference these entries instead of repeating
 * color literals.
 */
export const palette = deepFreeze({
  // Vivid Nights surfaces
  chrome: '#080909',
  canvas: '#0e1013',
  active: '#16191d',
  elevated: '#1d1f23',
  selected: '#23272e',

  // Vivid Nights boundaries
  boundarySubtle: '#181b20',
  boundaryStrong: '#30363f',
  boundaryFocus: '#3e4452',

  // Neutral content ink
  ink: '#abb2bf',
  inkBright: '#d7dae0',
  inkOnAccent: '#f8fafd',
  pureWhite: '#ffffff',
  inkMuted: '#7f848e',

  // Vivid syntax hues
  red: '#ef596f',
  yellow: '#e5c07b',
  blue: '#61afef',
  cyan: '#2bbac5',
  orange: '#d19a66',
  green: '#89ca78',
  purple: '#d55fde',

  // Signals and state accents
  invalid: '#f44747',
  embeddedBoundary: '#be5046',
  errorStrong: '#c24038',
  signal: '#528bff',
  indicator: '#4d78cc',
  action: '#30333d',
  bracketMatch: '#515a6b',

  // Version-control states
  added: '#109868',
  modified: '#948b60',
  deleted: '#9a353d',
  ignored: '#636b78',

  // Terminal ANSI colors
  ansiBlack: '#3f4451',
  ansiRed: '#e05561',
  ansiGreen: '#8cc265',
  ansiYellow: '#d18f52',
  ansiBlue: '#4aa5f0',
  ansiMagenta: '#c162de',
  ansiCyan: '#42b3c2',
  ansiBrightBlack: '#4f5666',
  ansiBrightRed: '#ff616e',
  ansiBrightGreen: '#a5e075',
  ansiBrightYellow: '#f0a45d',
  ansiBrightBlue: '#4dc4ff',
  ansiBrightMagenta: '#de73ff',
  ansiBrightCyan: '#4cd1e0',
  ansiBrightWhite: '#e6e6e6',

  // Alpha-bearing overlays
  selection: '#67769660',
  selectionHighlight: '#ffd33d44',
  scrollbar: '#4e566660',
  scrollbarHover: '#5a637580',
  scrollbarActive: '#747d9180',
  findMatch: '#d19a6644',
  inkFaint: '#abb2bf26',
  terminalSelection: '#abb2bf30',
  addedOverlay: '#10986844',
  deletedOverlay: '#9a353d44',
  addedTextOverlay: '#10986866',
  deletedTextOverlay: '#9a353d66',
  addedSubtleOverlay: '#1098681a',
  deletedSubtleOverlay: '#9a353d1a',
  infoOverlay: '#528bff44',
  elevatedOverlay: '#1d1f23f2',
  strongBoundaryOverlay: '#30363ff2',
  ansiGreenOverlay: '#8cc265f2',
  ansiRedOverlay: '#e05561f2',
  shadow: '#00000066',
  dimmed: '#000000c0',
} as const);
