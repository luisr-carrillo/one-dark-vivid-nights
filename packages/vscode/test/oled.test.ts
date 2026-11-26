import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { createThemeDocument } from '../src/theme-document.ts';
import { renderGeneratedTheme } from '../src/generated.ts';
import { themeFilePath } from '../src/theme-file.ts';
import type { TextMateRule } from '../src/textmate.ts';
import { transparencyRequiredColorIds } from '../src/color-id-registry.ts';
import { oneDarkVividNights as vivid, palette } from '@one-dark-vivid-nights/core';

function luminance(color: string): number {
  const rgb = [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16) / 255);
  const linear = rgb.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return linear[0]! * 0.2126 + linear[1]! * 0.7152 + linear[2]! * 0.0722;
}

function contrast(foreground: string, background: string): number {
  const [dark, light] = [luminance(foreground), luminance(background)].toSorted((a, b) => a - b);
  return (light! + 0.05) / (dark! + 0.05);
}

function composite(overlay: string, background: string): string {
  const alpha = parseInt(overlay.slice(7, 9), 16) / 255;
  const channels = [1, 3, 5].map((index) => {
    const foreground = parseInt(overlay.slice(index, index + 2), 16);
    const back = parseInt(background.slice(index, index + 2), 16);
    return Math.round(foreground * alpha + back * (1 - alpha))
      .toString(16)
      .padStart(2, '0');
  });
  return `#${channels.join('')}`;
}

function structure(rules: readonly TextMateRule[]) {
  return rules.map(({ settings, ...rule }) => ({
    ...rule,
    settings: { ...settings, foreground: undefined },
  }));
}

describe('OLED variant', () => {
  const base = createThemeDocument();
  const oled = createThemeDocument('oled');

  it('retains workbench coverage aside from intentional native colors and keeps exact Vivid syntax', () => {
    expect(Object.keys(oled.colors).filter((id) => !(id in base.colors))).toEqual([]);
    expect(
      Object.keys(base.colors)
        .filter((id) => !(id in oled.colors))
        .toSorted(),
    ).toEqual([
      'editor.lineHighlightBorder',
      'editorBracketMatch.foreground',
      'editorGroupHeader.border',
      'editorGroupHeader.tabsBorder',
      'editorWidget.resizeBorder',
      'tab.hoverBorder',
      'tab.unfocusedHoverBorder',
    ]);
    expect(Object.keys(oled.semanticTokenColors).toSorted()).toEqual(
      Object.keys(base.semanticTokenColors).toSorted(),
    );
    expect(structure(oled.tokenColors)).toEqual(structure(base.tokenColors));
    expect(oled.tokenColors).toEqual(base.tokenColors);
    expect(oled.semanticTokenColors).toEqual(base.semanticTokenColors);
  });

  it('preserves pair colorization when brackets match at the cursor', () => {
    expect(oled.colors['editorBracketMatch.foreground']).toBeUndefined();
    expect(oled.colors['editorBracketMatch.background']).toBeDefined();
    expect(oled.colors['editorBracketMatch.border']).toBeDefined();
    expect(
      new Set(
        Array.from(
          { length: 6 },
          (_, index) => oled.colors[`editorBracketHighlight.foreground${index + 1}`],
        ),
      ).size,
    ).toBe(5);
  });

  it('uses the near-black Zinc OLED surfaces and original syntax roles', () => {
    expect(oled.colors['editor.background']).toBe('#000000');
    expect(oled.colors['terminal.background']).toBe('#000000');
    expect(oled.colors['sideBar.background']).toBe('#0c0c0e');
    expect(oled.colors['activityBar.background']).toBe('#0c0c0e');
    expect(oled.colors['editor.foreground']).toBe(vivid.syntax.foreground);
    expect(oled.colors['editor.lineHighlightBackground']).toBe('#101013');
    for (const id of [
      'editorHoverWidget.background',
      'editorSuggestWidget.background',
      'notifications.background',
      'menu.background',
      'dropdown.listBackground',
      'editorActionList.background',
      'debugToolBar.background',
      'inlineChat.background',
      'agentFeedbackEditorWidget.background',
      'testing.peekHeaderBackground',
      'welcomePage.tileBackground',
    ]) {
      expect(oled.colors[id], id).toBe('#151518');
    }
    for (const id of [
      'input.background',
      'dropdown.background',
      'agentsChatInput.background',
      'inlineChatInput.background',
      'settings.textInputBackground',
      'settings.numberInputBackground',
      'editorCommentsWidget.replyInputBackground',
      'list.hoverBackground',
    ]) {
      expect(oled.colors[id], id).toBe('#1c1c20');
    }
    expect(oled.colors['list.activeSelectionBackground']).toBe('#242429');
    expect(oled.colors['list.inactiveSelectionBackground']).toBe('#202024');
    expect(oled.colors['sideBarStickyScroll.background']).toBe('#0c0c0e');
    expect(oled.colors['sideBarTitle.background']).toBe('#0c0c0e');
    expect(oled.colors['modernUI.shellBackground']).toBe('#09090b');
    expect(oled.colors['surface.border']).toBe('#1e1e23');
    expect(oled.colors.foreground).toBe('#e5e5e5');
    expect(oled.colors.strongForeground).toBe('#fafafa');
    expect(oled.colors.descriptionForeground).toBe('#a1a1a1');
    expect(oled.colors.focusBorder).toBe('#8c8c96');
    const foreground = (name: string) =>
      oled.tokenColors.find((rule) => rule.name === name)?.settings.foreground;
    expect(foreground('javascript-readwrite-variables')).toBe(vivid.syntax.variable);
    expect(foreground('javascript-functions')).toBe(vivid.syntax.function);
    expect(foreground('toml-comments')).toBe(vivid.syntax.comment);
  });

  it('uses only Zinc tiers for very dark background and border colors', () => {
    const tiers = new Set([
      '#000000',
      '#09090b',
      '#0c0c0e',
      '#101013',
      '#151518',
      '#151518f2',
      '#1c1c20',
      '#202024',
      '#242429',
      '#18181d',
      '#19191e',
      '#1e1e23',
      '#1f1f23',
      '#28282e',
      '#28282ef2',
      '#2c2c32',
      '#3a3a40',
      '#303037',
      '#33333b',
      '#1c1f2a80',
      '#1c1f2ab8',
    ]);
    for (const [id, value] of Object.entries(oled.colors)) {
      if (!/background|border/i.test(id) || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(value)) continue;
      if (value.length === 9 && value.endsWith('00')) continue;
      if (Math.max(...[1, 3, 5].map((index) => parseInt(value.slice(index, index + 2), 16))) > 70)
        continue;
      expect(tiers.has(value.toLowerCase()), `${id}: ${value}`).toBe(true);
    }
  });

  it('maintains separate interaction states in sidebar lists and controls', () => {
    expect(luminance(oled.colors['list.hoverBackground']!)).toBeGreaterThan(
      luminance(oled.colors['sideBar.background']!),
    );
    expect(luminance(oled.colors['list.inactiveSelectionBackground']!)).toBeGreaterThan(
      luminance(oled.colors['list.hoverBackground']!),
    );
    expect(luminance(oled.colors['list.activeSelectionBackground']!)).toBeGreaterThan(
      luminance(oled.colors['list.inactiveSelectionBackground']!),
    );
    expect(luminance(oled.colors['agentsNewSessionButton.hoverBackground']!)).toBeGreaterThan(
      luminance(oled.colors['agentsNewSessionButton.background']!),
    );
    expect(luminance(oled.colors['radio.inactiveHoverBackground']!)).toBeGreaterThan(
      luminance(oled.colors['radio.inactiveBackground']!),
    );
  });

  it('uses fills for toolbar and tab hover and reserves bright outlines for focus', () => {
    expect(oled.colors['toolbar.hoverOutline']).toBe('#00000000');
    expect(oled.colors['tab.hoverBorder']).toBeUndefined();
    expect(oled.colors['tab.unfocusedHoverBorder']).toBeUndefined();
    expect(oled.colors['toolbar.hoverBackground']).not.toBe(
      oled.colors['toolbar.activeBackground'],
    );
    expect(oled.colors['tab.hoverBackground']).not.toBe(oled.colors['tab.activeBackground']);
    expect(oled.colors['modernEditorTab.hoverBackground']).toBe(oled.colors['tab.hoverBackground']);
    expect(
      contrast(oled.colors.focusBorder!, oled.colors['toolbar.hoverBackground']!),
    ).toBeGreaterThanOrEqual(3);
  });

  it('does not box the current line and distinguishes passive frames from control borders', () => {
    expect(oled.colors['editor.lineHighlightBorder']).toBeUndefined();
    expect(oled.colors['editor.lineHighlightBackground']).toBe('#101013');
    for (const id of ['tab.border', 'tab.divider', 'panel.border', 'menu.separatorBackground']) {
      expect(luminance(oled.colors[id]!), id).toBeLessThan(
        luminance(oled.colors['editorWidget.border']!),
      );
    }
    for (const id of [
      'editorHoverWidget.border',
      'editorSuggestWidget.border',
      'widget.border',
      'menu.border',
      'notifications.border',
      'inlineChat.border',
    ]) {
      expect(oled.colors[id], id).toBe('#28282e');
    }
    for (const id of ['button.border', 'button.secondaryBorder', 'extensionButton.border']) {
      expect(luminance(oled.colors[id]!), id).toBeLessThan(luminance(oled.colors['input.border']!));
    }
    expect(luminance(oled.colors['tab.unfocusedActiveBorder']!)).toBeLessThan(
      luminance(oled.colors['tab.activeBorder']!),
    );
  });

  it('gives transient surfaces layers without lifting the code canvas', () => {
    expect(oled.colors['editorWidget.background']).toBe('#1f1f23');
    expect(oled.colors['quickInput.background']).toBe('#19191e');
    expect(oled.colors['quickInputTitle.background']).toBe(oled.colors['quickInput.background']);
    expect(oled.colors['editorWidget.border']).toBe('#33333b');
    expect(oled.colors['editor.border']).toBe('#28282e');
    expect(oled.colors['widget.border']).toBe('#28282e');
    expect(luminance(oled.colors['editorWidget.border']!)).toBeGreaterThan(
      luminance(oled.colors['widget.border']!),
    );
  });

  it('keeps decorative separators independent of normal muted text and focus', () => {
    for (const id of ['button.separator', 'extensionButton.separator', 'disabledForeground']) {
      expect(luminance(oled.colors[id]!), id).toBeLessThan(luminance(oled.colors.focusBorder!));
      expect(luminance(oled.colors[id]!), id).toBeLessThan(
        luminance(oled.colors.descriptionForeground!),
      );
    }
    expect(oled.colors.descriptionForeground).toBe('#a1a1a1');
  });

  it('keeps the original terminal selection without overriding the ANSI foreground', () => {
    expect(oled.colors['terminal.selectionForeground']).toBeUndefined();
    for (const id of ['terminal.selectionBackground', 'terminal.inactiveSelectionBackground']) {
      expect(oled.colors[id], id).toBe(base.colors[id]);
    }
  });

  it('separates editor selection from matching occurrences without recoloring syntax', () => {
    expect(oled.colors['editor.selectionForeground']).toBeUndefined();
    for (const surface of ['editor.background', 'editor.lineHighlightBackground']) {
      const canvas = oled.colors[surface]!;
      const active = composite(oled.colors['editor.selectionBackground']!, canvas);
      const inactive = composite(oled.colors['editor.inactiveSelectionBackground']!, canvas);
      const match = composite(oled.colors['editor.selectionHighlightBackground']!, canvas);
      expect(luminance(active), surface).toBeGreaterThan(luminance(inactive));
      expect(luminance(inactive), surface).toBeGreaterThan(luminance(match));
      expect(luminance(match), surface).toBeGreaterThan(luminance(canvas));
      for (const [role, color] of Object.entries(vivid.syntax)) {
        for (const background of [active, inactive, match]) {
          expect(contrast(color, background), `${role} on ${background}`).toBeGreaterThanOrEqual(
            4.5,
          );
        }
      }
    }
  });

  it('keeps translucent chat bubbles readable on editor and sidebar backgrounds', () => {
    for (const surface of ['editor.background', 'sideBar.background']) {
      const background = composite(
        oled.colors['chat.requestBubbleBackground']!,
        oled.colors[surface]!,
      );
      expect(contrast(oled.colors.foreground!, background), surface).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(oled.colors.descriptionForeground!, background),
        surface,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each([
    'editor.selectionBackground',
    'editor.findMatchBackground',
    'diffEditor.insertedTextBackground',
    'diffEditor.removedTextBackground',
  ])('keeps the editor foreground readable on composited %s', (overlay) => {
    for (const surface of ['editor.background', 'editor.lineHighlightBackground']) {
      const background = composite(oled.colors[overlay]!, oled.colors[surface]!);
      expect(
        contrast(oled.colors['editor.foreground']!, background),
        surface,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('retains all Vivid terminal ANSI and version-control colors', () => {
    for (const id of Object.keys(base.colors).filter(
      (key) => key.startsWith('terminal.ansi') || key.startsWith('gitDecoration.'),
    )) {
      expect(oled.colors[id], id).toBe(base.colors[id]);
    }
    expect(oled.colors['terminal.ansiBlack']).toBe(palette.ansiBlack);
  });

  it('keeps comments readable on the editor canvas and active line', () => {
    for (const id of ['editor.background', 'editor.lineHighlightBackground']) {
      expect(contrast(vivid.syntax.comment, oled.colors[id]!), id).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps the surface and interaction tiers ordered by luminance', () => {
    const tiers = [
      'editor.background',
      'modernUI.shellBackground',
      'sideBar.background',
      'editor.lineHighlightBackground',
      'editorHoverWidget.background',
      'quickInput.background',
      'input.background',
      'editorWidget.background',
      'list.activeSelectionBackground',
      'button.hoverBackground',
    ];
    for (const [index, id] of tiers.entries()) {
      if (index === 0) continue;
      expect(luminance(oled.colors[id]!), id).toBeGreaterThan(
        luminance(oled.colors[tiers[index - 1]!]!),
      );
    }
  });

  it.each([
    ['editor.foreground', 'editor.background'],
    ['terminal.foreground', 'terminal.background'],
    ['sideBar.foreground', 'sideBar.background'],
    ['sideBarSectionHeader.foreground', 'sideBarSectionHeader.background'],
    ['activityBar.inactiveForeground', 'activityBar.background'],
    ['descriptionForeground', 'editorWidget.background'],
    ['editorWidget.foreground', 'editorWidget.background'],
    ['editorHoverWidget.foreground', 'editorHoverWidget.background'],
    ['editorSuggestWidget.selectedForeground', 'editorSuggestWidget.selectedBackground'],
    ['quickInput.foreground', 'quickInput.background'],
    ['quickInputList.focusHighlightForeground', 'quickInputList.focusBackground'],
    ['notifications.foreground', 'notifications.background'],
    ['menu.foreground', 'menu.background'],
    ['menu.selectionForeground', 'menu.selectionBackground'],
    ['input.foreground', 'input.background'],
    ['input.placeholderForeground', 'input.background'],
    ['agentsChatInput.placeholderForeground', 'agentsChatInput.background'],
    ['inlineChatInput.placeholderForeground', 'inlineChatInput.background'],
    ['settings.textInputForeground', 'settings.textInputBackground'],
    ['dropdown.foreground', 'dropdown.background'],
    ['dropdown.foreground', 'dropdown.listBackground'],
    ['list.activeSelectionForeground', 'list.activeSelectionBackground'],
    ['list.inactiveSelectionForeground', 'list.inactiveSelectionBackground'],
    ['list.deemphasizedForeground', 'list.activeSelectionBackground'],
    ['gitDecoration.addedResourceForeground', 'list.activeSelectionBackground'],
    ['gitDecoration.modifiedResourceForeground', 'list.activeSelectionBackground'],
    ['gitDecoration.deletedResourceForeground', 'list.activeSelectionBackground'],
    ['editorActionList.foreground', 'editorActionList.background'],
    ['inlineChat.foreground', 'inlineChat.background'],
    ['settings.numberInputForeground', 'settings.numberInputBackground'],
    ['radio.inactiveForeground', 'radio.inactiveHoverBackground'],
    ['agentsNewSessionButton.foreground', 'agentsNewSessionButton.hoverBackground'],
    ['tab.inactiveForeground', 'tab.inactiveBackground'],
    ['button.foreground', 'button.background'],
    ['button.foreground', 'button.hoverBackground'],
    ['button.secondaryForeground', 'button.secondaryHoverBackground'],
    ['extensionButton.prominentForeground', 'extensionButton.prominentHoverBackground'],
    ['activityBarBadge.foreground', 'activityBarBadge.background'],
    ['activityErrorBadge.foreground', 'activityErrorBadge.background'],
    ['debugView.exceptionLabelForeground', 'debugView.exceptionLabelBackground'],
    ['statusBarItem.errorHoverForeground', 'statusBarItem.errorHoverBackground'],
  ])('keeps %s readable on %s at 4.5:1', (text, surface) => {
    expect(contrast(oled.colors[text]!, oled.colors[surface]!)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ['input.border', 'input.background'],
    ['input.border', 'editorWidget.background'],
    ['input.border', 'sideBar.background'],
    ['focusBorder', 'sideBar.background'],
    ['dropdown.border', 'dropdown.background'],
    ['settings.textInputBorder', 'settings.textInputBackground'],
    ['focusBorder', 'button.hoverBackground'],
    ['checkbox.border', 'checkbox.background'],
    ['radio.inactiveBorder', 'radio.inactiveHoverBackground'],
    ['agentsChatInput.border', 'agentsChatInput.background'],
    ['focusBorder', 'input.background'],
    ['list.focusOutline', 'list.focusBackground'],
    ['editorSuggestWidget.focusOutline', 'editorSuggestWidget.selectedBackground'],
    ['activityBar.activeBorder', 'activityBar.background'],
    ['tab.activeBorder', 'tab.activeBackground'],
    ['tab.unfocusedActiveBorder', 'tab.unfocusedActiveBackground'],
    ['panelTitle.activeBorder', 'panel.background'],
    ['terminal.tab.activeBorder', 'terminal.background'],
    ['sash.hoverBorder', 'editorHoverWidget.background'],
  ])('keeps %s distinguishable on %s at 3:1', (border, surface) => {
    expect(contrast(oled.colors[border]!, oled.colors[surface]!)).toBeGreaterThanOrEqual(3);
  });

  it('keeps required overlays translucent', () => {
    for (const id of transparencyRequiredColorIds) {
      const color = oled.colors[id];
      if (color === undefined) continue;
      expect(color, id).toMatch(/^#[\da-f]{8}$/i);
      expect(color.slice(-2).toLowerCase(), id).not.toBe('ff');
    }
  });

  it('writes deterministic tracked artifacts for both variants', () => {
    for (const variant of ['base', 'oled'] as const) {
      expect(renderGeneratedTheme(variant)).toBe(renderGeneratedTheme(variant));
      expect(readFileSync(themeFilePath(variant), 'utf8')).toBe(renderGeneratedTheme(variant));
    }
  });

  it('does not change the approved phase-one base artifact', () => {
    expect(createHash('sha256').update(renderGeneratedTheme()).digest('hex')).toBe(
      '0f56f680bc7337d85b1e9df1a93dba1a330e81ded595beeee89eff081a45ce2e',
    );
  });
});
