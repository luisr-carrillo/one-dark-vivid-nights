import { describe, expect, it } from 'vitest';
import { collectLeaves, oneDarkVividNights as theme } from '../src/index.js';

const EXPECTED_COLORS: Readonly<Record<string, string>> = {
  // Canonical Vivid Nights surfaces
  'surfaces.chrome': '#080909',
  'surfaces.canvas': '#0e1013',
  'surfaces.workbench': '#0e1013',
  'surfaces.input': '#1d1f23',
  'surfaces.active': '#16191d',
  'surfaces.hover': '#16191d',
  'surfaces.controlHover': '#16191d',
  'surfaces.inactiveSelected': '#16191d',
  'surfaces.elevated': '#1d1f23',
  'surfaces.picker': '#1d1f23',
  'surfaces.dialog': '#1d1f23',
  'surfaces.selected': '#23272e',
  'boundaries.subtle': '#181b20',
  'boundaries.strong': '#30363f',
  'boundaries.tabDivider': '#181b20',
  'boundaries.floating': '#30363f',
  'boundaries.editorFrame': '#30363f',
  'boundaries.editorAreaFrame': '#181b20',
  'boundaries.annotation': '#3e4452',
  'boundaries.control': '#30363f',
  'boundaries.actionFrame': '#30363f',
  'boundaries.activeIndicator': '#d7dae0',
  'boundaries.inactiveIndicator': '#d7dae0',
  'boundaries.actionSeparator': '#3e4452',
  'boundaries.pointerOutline': '#3e4452',
  'boundaries.sashHover': '#3e4452',
  'boundaries.focus': '#3e4452',

  // Neutral content
  'content.foreground': '#abb2bf',
  'content.foregroundBright': '#d7dae0',
  'content.foregroundOnAccent': '#f8fafd',
  'content.foregroundOnError': '#f8fafd',
  'content.foregroundMuted': '#7f848e',
  'content.foregroundDisabled': '#7f848e',
  'content.foregroundFaint': '#abb2bf26',

  // Canonical syntax roles
  'syntax.foreground': '#abb2bf',
  'syntax.comment': '#7f848e',
  'syntax.variable': '#ef596f',
  'syntax.property': '#ef596f',
  'syntax.type': '#e5c07b',
  'syntax.function': '#61afef',
  'syntax.constructor': '#61afef',
  'syntax.operator': '#2bbac5',
  'syntax.enumMember': '#2bbac5',
  'syntax.escape': '#2bbac5',
  'syntax.constant': '#d19a66',
  'syntax.number': '#d19a66',
  'syntax.string': '#89ca78',
  'syntax.keyword': '#d55fde',
  'syntax.invalid': '#f44747',

  // Interaction states
  'interaction.accent': '#61afef',
  'interaction.indicator': '#4d78cc',
  'interaction.primaryAction': '#30333d',
  'interaction.primaryActionHover': '#3e4452',
  'interaction.prominentActionHover': '#3e4452',
  'interaction.cursor': '#528bff',
  'interaction.selection': '#67769660',
  'interaction.editorSelection': '#67769660',
  'interaction.editorInactiveSelection': '#67769660',
  'interaction.editorSelectionMatch': '#ffd33d44',
  'interaction.editorSelectionMatchBorder': '#3e4452',
  'interaction.selectionHighlight': '#ffd33d44',
  'interaction.bracketMatch': '#515a6b',
  'interaction.findMatch': '#d19a6644',
  'interaction.findMatchOccurrenceBorder': '#d19a66',
  'interaction.inactiveModifiedBorder': '#3e4452',
  'interaction.wordHighlightBorder': '#7f848e',
  'interaction.link': '#61afef',
  'interaction.scrollbar': '#4e566660',
  'interaction.scrollbarHover': '#5a637580',
  'interaction.scrollbarActive': '#747d9180',

  // Diagnostics
  'diagnostics.error': '#f44747',
  'diagnostics.errorStrong': '#c24038',
  'diagnostics.warning': '#d19a66',
  'diagnostics.info': '#528bff',
  'diagnostics.hint': '#7f848e',

  // Version control
  'versionControl.added': '#109868',
  'versionControl.modified': '#948b60',
  'versionControl.deleted': '#9a353d',
  'versionControl.renamed': '#528bff',
  'versionControl.ignored': '#636b78',
  'versionControl.addedOverlay': '#10986844',
  'versionControl.deletedOverlay': '#9a353d44',

  // Terminal surface and complete ANSI palette
  'terminal.foreground': '#abb2bf',
  'terminal.background': '#0e1013',
  'terminal.cursor': '#528bff',
  'terminal.selection': '#abb2bf30',
  'terminal.ansi.black': '#3f4451',
  'terminal.ansi.red': '#e05561',
  'terminal.ansi.green': '#8cc265',
  'terminal.ansi.yellow': '#d18f52',
  'terminal.ansi.blue': '#4aa5f0',
  'terminal.ansi.magenta': '#c162de',
  'terminal.ansi.cyan': '#42b3c2',
  'terminal.ansi.white': '#d7dae0',
  'terminal.ansi.brightBlack': '#4f5666',
  'terminal.ansi.brightRed': '#ff616e',
  'terminal.ansi.brightGreen': '#a5e075',
  'terminal.ansi.brightYellow': '#f0a45d',
  'terminal.ansi.brightBlue': '#4dc4ff',
  'terminal.ansi.brightMagenta': '#de73ff',
  'terminal.ansi.brightCyan': '#4cd1e0',
  'terminal.ansi.brightWhite': '#e6e6e6',
};

function resolvePath(value: unknown, path: string): unknown {
  return path
    .split('.')
    .reduce<unknown>(
      (current, key) =>
        current === null || typeof current !== 'object'
          ? undefined
          : (current as Record<string, unknown>)[key],
      value,
    );
}

describe('approved canonical colors', () => {
  it.each(Object.entries(EXPECTED_COLORS))('role %s is exactly %s', (path, expected) => {
    expect(resolvePath(theme, path), `role ${path} must be defined`).toBeDefined();
    expect(resolvePath(theme, path)).toBe(expected);
  });

  it('defines every required role and no unexpected roles', () => {
    const colorPaths = collectLeaves(theme)
      .map((leaf) => leaf.path)
      .filter((path) => path !== 'name' && path !== 'appearance')
      .toSorted();
    expect(colorPaths).toEqual(Object.keys(EXPECTED_COLORS).toSorted());
  });
});
