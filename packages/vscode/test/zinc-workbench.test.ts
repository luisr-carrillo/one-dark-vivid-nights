import { describe, expect, it } from 'vitest';
import { createThemeDocument } from '../src/theme-document.ts';
import { oneDarkVividNights as vivid } from '@one-dark-vivid-nights/core';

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

describe('Zinc workbench', () => {
  const { colors, tokenColors } = createThemeDocument();

  it('preserves pair colorization when brackets match at the cursor', () => {
    expect(colors['editorBracketMatch.foreground']).toBeUndefined();
    expect(colors['editorBracketMatch.background']).toBeDefined();
    expect(colors['editorBracketMatch.border']).toBeDefined();
  });

  it('uses pure-black canvases, Zinc surfaces, and original syntax roles', () => {
    expect(colors['editor.background']).toBe('#000000');
    expect(colors['terminal.background']).toBe('#000000');
    expect(colors['sideBar.background']).toBe('#0c0c0e');
    expect(colors['activityBar.background']).toBe('#0c0c0e');
    expect(colors['editor.foreground']).toBe(vivid.syntax.foreground);
    expect(colors['editor.lineHighlightBackground']).toBe('#101013');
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
      expect(colors[id], id).toBe('#151518');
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
      expect(colors[id], id).toBe('#1c1c20');
    }
    expect(colors['list.activeSelectionBackground']).toBe('#242429');
    expect(colors['list.inactiveSelectionBackground']).toBe('#202024');
    expect(colors['sideBarStickyScroll.background']).toBe('#0c0c0e');
    expect(colors['sideBarTitle.background']).toBe('#0c0c0e');
    expect(colors['modernUI.shellBackground']).toBe('#09090b');
    expect(colors['surface.border']).toBe('#1e1e23');
    expect(colors.foreground).toBe('#e5e5e5');
    expect(colors.strongForeground).toBe('#fafafa');
    expect(colors.descriptionForeground).toBe('#a1a1a1');
    expect(colors.focusBorder).toBe('#8c8c96');
    const foreground = (name: string) =>
      tokenColors.find((rule) => rule.name === name)?.settings.foreground;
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
    for (const [id, value] of Object.entries(colors)) {
      if (!/background|border/i.test(id) || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(value)) continue;
      if (value.length === 9 && value.endsWith('00')) continue;
      if (Math.max(...[1, 3, 5].map((index) => parseInt(value.slice(index, index + 2), 16))) > 70)
        continue;
      expect(tiers.has(value.toLowerCase()), `${id}: ${value}`).toBe(true);
    }
  });

  it('maintains separate interaction states in sidebar lists and controls', () => {
    expect(luminance(colors['list.hoverBackground']!)).toBeGreaterThan(
      luminance(colors['sideBar.background']!),
    );
    expect(luminance(colors['list.inactiveSelectionBackground']!)).toBeGreaterThan(
      luminance(colors['list.hoverBackground']!),
    );
    expect(luminance(colors['list.activeSelectionBackground']!)).toBeGreaterThan(
      luminance(colors['list.inactiveSelectionBackground']!),
    );
    expect(luminance(colors['agentsNewSessionButton.hoverBackground']!)).toBeGreaterThan(
      luminance(colors['agentsNewSessionButton.background']!),
    );
    expect(luminance(colors['radio.inactiveHoverBackground']!)).toBeGreaterThan(
      luminance(colors['radio.inactiveBackground']!),
    );
  });

  it('uses fills for toolbar and tab hover and reserves bright outlines for focus', () => {
    expect(colors['toolbar.hoverOutline']).toBe('#00000000');
    expect(colors['tab.hoverBorder']).toBeUndefined();
    expect(colors['tab.unfocusedHoverBorder']).toBeUndefined();
    expect(colors['toolbar.hoverBackground']).not.toBe(colors['toolbar.activeBackground']);
    expect(colors['tab.hoverBackground']).not.toBe(colors['tab.activeBackground']);
    expect(colors['modernEditorTab.hoverBackground']).toBe(colors['tab.hoverBackground']);
    expect(
      contrast(colors.focusBorder!, colors['toolbar.hoverBackground']!),
    ).toBeGreaterThanOrEqual(3);
  });

  it('does not box the current line and distinguishes passive frames from control borders', () => {
    expect(colors['editor.lineHighlightBorder']).toBeUndefined();
    expect(colors['editor.lineHighlightBackground']).toBe('#101013');
    for (const id of ['tab.border', 'tab.divider', 'panel.border', 'menu.separatorBackground']) {
      expect(luminance(colors[id]!), id).toBeLessThan(luminance(colors['editorWidget.border']!));
    }
    for (const id of [
      'editorHoverWidget.border',
      'editorSuggestWidget.border',
      'widget.border',
      'menu.border',
      'notifications.border',
      'inlineChat.border',
    ]) {
      expect(colors[id], id).toBe('#28282e');
    }
    for (const id of ['button.border', 'button.secondaryBorder', 'extensionButton.border']) {
      expect(luminance(colors[id]!), id).toBeLessThan(luminance(colors['input.border']!));
    }
    expect(luminance(colors['tab.unfocusedActiveBorder']!)).toBeLessThan(
      luminance(colors['tab.activeBorder']!),
    );
  });

  it('gives transient surfaces layers without lifting the code canvas', () => {
    expect(colors['editorWidget.background']).toBe('#1f1f23');
    expect(colors['quickInput.background']).toBe('#19191e');
    expect(colors['quickInputTitle.background']).toBe(colors['quickInput.background']);
    expect(colors['editorWidget.border']).toBe('#33333b');
    expect(colors['editor.border']).toBe('#28282e');
    expect(colors['widget.border']).toBe('#28282e');
    expect(luminance(colors['editorWidget.border']!)).toBeGreaterThan(
      luminance(colors['widget.border']!),
    );
  });

  it('keeps decorative separators independent of normal muted text and focus', () => {
    for (const id of ['button.separator', 'extensionButton.separator', 'disabledForeground']) {
      expect(luminance(colors[id]!), id).toBeLessThan(luminance(colors.focusBorder!));
      expect(luminance(colors[id]!), id).toBeLessThan(luminance(colors.descriptionForeground!));
    }
    expect(colors.descriptionForeground).toBe('#a1a1a1');
  });

  it('keeps the original terminal selection without overriding the ANSI foreground', () => {
    expect(colors['terminal.selectionForeground']).toBeUndefined();
    expect(colors['terminal.selectionBackground']).toBe(vivid.terminal.selection);
    expect(colors['terminal.inactiveSelectionBackground']).toBe(vivid.content.foregroundFaint);
  });

  it('separates editor selection from matching occurrences without recoloring syntax', () => {
    expect(colors['editor.selectionForeground']).toBeUndefined();
    for (const surface of ['editor.background', 'editor.lineHighlightBackground']) {
      const canvas = colors[surface]!;
      const active = composite(colors['editor.selectionBackground']!, canvas);
      const inactive = composite(colors['editor.inactiveSelectionBackground']!, canvas);
      const match = composite(colors['editor.selectionHighlightBackground']!, canvas);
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
      const background = composite(colors['chat.requestBubbleBackground']!, colors[surface]!);
      expect(contrast(colors.foreground!, background), surface).toBeGreaterThanOrEqual(4.5);
      expect(contrast(colors.descriptionForeground!, background), surface).toBeGreaterThanOrEqual(
        4.5,
      );
    }
  });

  it.each([
    'editor.selectionBackground',
    'editor.findMatchBackground',
    'diffEditor.insertedTextBackground',
    'diffEditor.removedTextBackground',
  ])('keeps the editor foreground readable on composited %s', (overlay) => {
    for (const surface of ['editor.background', 'editor.lineHighlightBackground']) {
      const background = composite(colors[overlay]!, colors[surface]!);
      expect(contrast(colors['editor.foreground']!, background), surface).toBeGreaterThanOrEqual(
        4.5,
      );
    }
  });

  it('retains all Vivid terminal ANSI colors', () => {
    for (const [role, color] of Object.entries(vivid.terminal.ansi)) {
      const id = `terminal.ansi${role[0]!.toUpperCase()}${role.slice(1)}`;
      expect(colors[id], id).toBe(color);
    }
  });

  it('keeps comments readable on the editor canvas and active line', () => {
    for (const id of ['editor.background', 'editor.lineHighlightBackground']) {
      expect(contrast(vivid.syntax.comment, colors[id]!), id).toBeGreaterThanOrEqual(4.5);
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
      expect(luminance(colors[id]!), id).toBeGreaterThan(luminance(colors[tiers[index - 1]!]!));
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
    expect(contrast(colors[text]!, colors[surface]!)).toBeGreaterThanOrEqual(4.5);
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
    expect(contrast(colors[border]!, colors[surface]!)).toBeGreaterThanOrEqual(3);
  });
});
