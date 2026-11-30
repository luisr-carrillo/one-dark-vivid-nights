import { readFileSync } from 'node:fs';
import { oneDarkVividNights as theme } from '@one-dark-vivid-nights/core';
import { describe, expect, it } from 'vitest';
import { toZedColor } from '../src/serialize-color.ts';
import type { Style } from '../src/theme-contract.ts';
import { createThemeFamily } from '../src/theme-family.ts';

const vscodeTheme = JSON.parse(
  readFileSync(
    new URL('../../vscode/themes/one-dark-vivid-nights-color-theme.json', import.meta.url),
    'utf8',
  ),
) as { colors: Record<string, string> };

function luminance(color: string): number {
  const channels = [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return linear[0]! * 0.2126 + linear[1]! * 0.7152 + linear[2]! * 0.0722;
}

function contrast(foreground: string, background: string): number {
  const [dark, light] = [luminance(foreground), luminance(background)].toSorted((a, b) => a - b);
  return (light! + 0.05) / (dark! + 0.05);
}

function composite(overlay: string, background: string, opacity = 1): string {
  const alpha = (parseInt(overlay.slice(7, 9), 16) / 255) * opacity;
  const channels = [1, 3, 5].map((index) => {
    const foreground = parseInt(overlay.slice(index, index + 2), 16);
    const back = parseInt(background.slice(index, index + 2), 16);
    return Math.round(foreground * alpha + back * (1 - alpha))
      .toString(16)
      .padStart(2, '0');
  });
  return `#${channels.join('')}`;
}

describe('Zed Zinc workbench', () => {
  const style = createThemeFamily().themes[0]!.style;
  const vscode = vscodeTheme.colors;

  it('matches the corresponding VS Code surface and text roles', () => {
    const roles: [keyof Style, string][] = [
      ['background', 'modernUI.shellBackground'],
      ['panel.background', 'sideBar.background'],
      ['title_bar.background', 'titleBar.activeBackground'],
      ['status_bar.background', 'statusBar.background'],
      ['elevated_surface.background', 'editorHoverWidget.background'],
      ['element.background', 'input.background'],
      ['ghost_element.hover', 'list.hoverBackground'],
      ['element.selected', 'list.activeSelectionBackground'],
      ['panel.overlay_hover', 'list.hoverBackground'],
      ['tab_bar.background', 'editorGroupHeader.tabsBackground'],
      ['tab.inactive_background', 'tab.inactiveBackground'],
      ['tab.active_background', 'tab.activeBackground'],
      ['editor.background', 'editor.background'],
      ['editor.gutter.background', 'editor.background'],
      ['editor.active_line.background', 'editor.lineHighlightBackground'],
      ['editor.foreground', 'editor.foreground'],
      ['terminal.background', 'terminal.background'],
      ['terminal.ansi.background', 'terminal.background'],
      ['terminal.foreground', 'terminal.foreground'],
      ['text', 'foreground'],
      ['text.muted', 'descriptionForeground'],
      ['text.disabled', 'disabledForeground'],
      ['editor.line_number', 'editorLineNumber.foreground'],
      ['editor.active_line_number', 'editorLineNumber.activeForeground'],
      ['editor.code_lens.foreground', 'editorCodeLens.foreground'],
      ['border.focused', 'focusBorder'],
      ['panel.focused_border', 'focusBorder'],
      ['pane.focused_border', 'focusBorder'],
      ['editor.document_highlight.bracket_background', 'editorBracketMatch.background'],
      ['editor.document_highlight.read_background', 'editor.wordHighlightBackground'],
      ['editor.document_highlight.write_background', 'editor.wordHighlightStrongBackground'],
      ['search.match_background', 'editor.findMatchBackground'],
      ['drop_target.background', 'list.dropBackground'],
    ];
    for (const [zedKey, vscodeKey] of roles) {
      expect(vscode[vscodeKey], vscodeKey).toBeDefined();
      expect(style[zedKey], zedKey).toBe(toZedColor(vscode[vscodeKey]!));
    }
  });

  it('sets the local cursor and selection while leaving other players to Zed', () => {
    expect(style.players).toEqual([
      {
        cursor: toZedColor(vscode['editorCursor.foreground']!),
        selection: toZedColor(vscode['editor.selectionBackground']!),
      },
    ]);
  });

  it('keeps interaction tiers distinct and focus visible', () => {
    expect(luminance(style['ghost_element.hover']!)).toBeGreaterThan(
      luminance(style['panel.background']!),
    );
    expect(luminance(style['element.selected']!)).toBeGreaterThan(
      luminance(style['ghost_element.hover']!),
    );
    expect(luminance(style['element.active']!)).toBeGreaterThan(
      luminance(style['element.background']!),
    );
    expect(luminance(style['element.selected']!)).toBeGreaterThan(
      luminance(style['element.active']!),
    );
    expect(luminance(style['ghost_element.active']!)).toBeGreaterThan(
      luminance(style['ghost_element.hover']!),
    );
    expect(luminance(style['element.hover']!)).toBeGreaterThan(
      luminance(style['element.background']!),
    );
    for (const background of [style['element.background']!, style['element.selected']!]) {
      expect(contrast(style['border.focused']!, background)).toBeGreaterThanOrEqual(3);
    }
  });

  it('keeps UI text and muted text readable on Zinc surfaces', () => {
    for (const background of [
      style['panel.background']!,
      style['elevated_surface.background']!,
      style['element.background']!,
      style['element.selected']!,
      style['element.hover']!,
    ]) {
      expect(contrast(style.text!, background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(style['text.muted']!, background)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('preserves syntax contrast on the canvas and local selection', () => {
    const selection = style.players![0]!.selection!;
    for (const canvas of [style['editor.background']!, style['editor.active_line.background']!]) {
      const active = composite(selection, canvas);
      // Zed halves local selection opacity when the editor loses focus.
      const inactive = composite(selection, canvas, 0.5);
      expect(luminance(active)).toBeGreaterThan(luminance(inactive));
      expect(luminance(inactive)).toBeGreaterThan(luminance(canvas));
      for (const color of Object.values(theme.syntax)) {
        for (const background of [canvas, active, inactive]) {
          expect(contrast(color, background), `${color} on ${background}`).toBeGreaterThanOrEqual(
            4.5,
          );
        }
      }
    }
  });

  it('keeps editor text readable over search and diff overlays', () => {
    for (const overlay of [
      style['search.match_background']!,
      style['search.active_match_background']!,
      style['editor.diff_hunk.added.background']!,
      style['editor.diff_hunk.deleted.background']!,
    ]) {
      for (const canvas of [style['editor.background']!, style['editor.active_line.background']!]) {
        expect(
          contrast(style['editor.foreground']!, composite(overlay, canvas)),
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});
