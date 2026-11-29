import { content } from './content.js';
import { deepFreeze } from './freeze.js';
import { interaction } from './interaction.js';

const black = '#000000';
const input = '#1c1c20';
const controlHover = '#2c2c32';
const strong = '#303037';
const floating = '#28282e';
const bright = '#fafafa';

/** Zinc workbench roles supplement the shared theme without changing its syntax or ANSI colors. */
export const zincWorkbench = deepFreeze({
  surfaces: {
    chrome: '#09090b',
    canvas: black,
    workbench: '#0c0c0e',
    input,
    active: '#101013',
    hover: input,
    controlHover,
    inactiveSelected: '#202024',
    elevated: '#151518',
    picker: '#19191e',
    dialog: '#1f1f23',
    selected: '#242429',
  },
  boundaries: {
    subtle: '#1e1e23',
    strong,
    tabDivider: '#18181d',
    floating,
    editorFrame: '#33333b',
    editorAreaFrame: floating,
    annotation: '#55555f',
    control: '#696971',
    actionFrame: strong,
    activeIndicator: '#74747e',
    inactiveIndicator: '#62626d',
    actionSeparator: strong,
    pointerOutline: '#00000000',
    sashHover: '#65656e',
    focus: '#8c8c96',
  },
  content: {
    ...content,
    foreground: '#e5e5e5',
    foregroundBright: bright,
    foregroundOnAccent: black,
    foregroundOnError: bright,
    foregroundMuted: '#a1a1a1',
    foregroundDisabled: '#54545c',
  },
  interaction: {
    ...interaction,
    primaryAction: input,
    primaryActionHover: controlHover,
    prominentActionHover: '#5e89df',
    // Tint the backdrop without replacing syntax colors.
    editorSelection: '#1c1f2ab8',
    editorInactiveSelection: '#1c1f2a80',
    editorSelectionMatch: '#6776960e',
    editorSelectionMatchBorder: strong,
    bracketMatch: '#3a3a40',
    findMatchOccurrenceBorder: '#a37b50',
    inactiveModifiedBorder: '#465b80',
  },
  overlays: {
    elevated: '#151518f2',
    floatingBoundary: '#28282ef2',
  },
});
