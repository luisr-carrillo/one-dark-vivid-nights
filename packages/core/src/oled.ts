import { deepFreeze } from './freeze.js';
import { palette } from './palette.js';

/**
 * OLED palette for VS Code. Zinc-inspired dark surfaces remain close to true
 * black while retaining the original Vivid Nights syntax and terminal colors.
 */
export const oledPalette: { readonly [K in keyof typeof palette]: string } = deepFreeze({
  ...palette,
  chrome: '#09090b',
  canvas: '#000000',
  active: '#101013',
  elevated: '#151518',
  selected: '#242429',
  boundarySubtle: '#1e1e23',
  boundaryStrong: '#303037',
  boundaryFocus: '#8c8c96',
  // Keep editor syntax, terminal and colored accents independent of UI ink.
  // Dark text on the original blue indicator provides readable contrast.
  inkOnAccent: '#000000',
  action: '#1c1c20',
  bracketMatch: '#3a3a40',
  elevatedOverlay: '#151518f2',
  strongBoundaryOverlay: '#28282ef2',
});

const p = oledPalette;
const uiBright = '#fafafa';

/** The platform-neutral roles used to render the VS Code OLED variant. */
export const oneDarkVividNightsOled = deepFreeze({
  name: 'One Dark Vivid Nights OLED',
  appearance: 'dark',
  surfaces: {
    chrome: p.chrome,
    canvas: p.canvas,
    workbench: '#0c0c0e',
    input: p.action,
    active: p.active,
    hover: p.action,
    controlHover: '#2c2c32',
    inactiveSelected: '#202024',
    elevated: p.elevated,
    picker: '#19191e',
    dialog: '#1f1f23',
    selected: p.selected,
  },
  boundaries: {
    subtle: p.boundarySubtle,
    strong: p.boundaryStrong,
    tabDivider: '#18181d',
    floating: '#28282e',
    // The native modal editor reuses editorWidget.border over a black canvas.
    editorFrame: '#33333b',
    // Modern UI shares its editor perimeter with modal editors.
    editorAreaFrame: '#28282e',
    annotation: '#55555f',
    control: '#696971',
    actionFrame: p.boundaryStrong,
    activeIndicator: '#74747e',
    inactiveIndicator: '#62626d',
    actionSeparator: p.boundaryStrong,
    pointerOutline: '#00000000',
    sashHover: '#65656e',
    focus: p.boundaryFocus,
  },
  content: {
    foreground: '#e5e5e5',
    foregroundBright: uiBright,
    foregroundOnAccent: p.inkOnAccent,
    foregroundOnError: uiBright,
    foregroundMuted: '#a1a1a1',
    // VS Code also uses this for horizontal action-bar separators.
    foregroundDisabled: '#54545c',
    foregroundFaint: p.inkFaint,
  },
  syntax: {
    foreground: p.ink,
    comment: p.inkMuted,
    variable: p.red,
    property: p.red,
    type: p.yellow,
    function: p.blue,
    constructor: p.blue,
    operator: p.cyan,
    enumMember: p.cyan,
    escape: p.cyan,
    constant: p.orange,
    number: p.orange,
    string: p.green,
    keyword: p.purple,
    invalid: p.invalid,
  },
  interaction: {
    accent: p.blue,
    indicator: p.indicator,
    primaryAction: p.action,
    primaryActionHover: '#2c2c32',
    prominentActionHover: '#5e89df',
    cursor: p.signal,
    selection: p.selection,
    // Tint the backdrop without overriding syntax or washing out muted tokens.
    editorSelection: '#1c1f2ab8',
    editorInactiveSelection: '#1c1f2a80',
    editorSelectionMatch: '#6776960e',
    editorSelectionMatchBorder: p.boundaryStrong,
    selectionHighlight: p.selectionHighlight,
    bracketMatch: p.bracketMatch,
    findMatch: p.findMatch,
    findMatchOccurrenceBorder: '#a37b50',
    inactiveModifiedBorder: '#465b80',
    wordHighlightBorder: p.inkMuted,
    link: p.blue,
    scrollbar: p.scrollbar,
    scrollbarHover: p.scrollbarHover,
    scrollbarActive: p.scrollbarActive,
  },
  diagnostics: {
    error: p.invalid,
    errorStrong: p.errorStrong,
    warning: p.orange,
    info: p.signal,
    hint: p.inkMuted,
  },
  versionControl: {
    added: p.added,
    modified: p.modified,
    deleted: p.deleted,
    renamed: p.signal,
    ignored: p.ignored,
    addedOverlay: p.addedOverlay,
    deletedOverlay: p.deletedOverlay,
  },
  terminal: {
    foreground: p.ink,
    background: p.canvas,
    cursor: p.signal,
    selection: p.terminalSelection,
    ansi: {
      black: p.ansiBlack,
      red: p.ansiRed,
      green: p.ansiGreen,
      yellow: p.ansiYellow,
      blue: p.ansiBlue,
      magenta: p.ansiMagenta,
      cyan: p.ansiCyan,
      white: p.inkBright,
      brightBlack: p.ansiBrightBlack,
      brightRed: p.ansiBrightRed,
      brightGreen: p.ansiBrightGreen,
      brightYellow: p.ansiBrightYellow,
      brightBlue: p.ansiBrightBlue,
      brightMagenta: p.ansiBrightMagenta,
      brightCyan: p.ansiBrightCyan,
      brightWhite: p.ansiBrightWhite,
    },
  },
});
